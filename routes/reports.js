const express = require('express');
const jwt = require('jsonwebtoken');
const Contact = require('../models/Contact');
const Project = require('../models/Project');
const Task = require('../models/Task');
const User = require('../models/User');

const router = express.Router();

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'Erişim için token gerekli' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ message: 'Geçersiz token' });
  }
};

// Get dashboard statistics
router.get('/dashboard', authenticateToken, async (req, res) => {
  try {
    // Contact statistics
    const totalContacts = await Contact.countDocuments();
    const leadsCount = await Contact.countDocuments({ status: 'lead' });
    const prospectsCount = await Contact.countDocuments({ status: 'prospect' });
    const activeContactsCount = await Contact.countDocuments({ status: 'active' });

    // Project statistics
    const totalProjects = await Project.countDocuments();
    const planningProjects = await Project.countDocuments({ status: 'planning' });
    const inProgressProjects = await Project.countDocuments({ status: 'in-progress' });
    const completedProjects = await Project.countDocuments({ status: 'completed' });

    // Task statistics
    const totalTasks = await Task.countDocuments();
    const todoTasks = await Task.countDocuments({ status: 'todo' });
    const inProgressTasks = await Task.countDocuments({ status: 'in-progress' });
    const completedTasks = await Task.countDocuments({ status: 'completed' });

    // User statistics
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });

    // Recent activities (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentContacts = await Contact.countDocuments({ 
      createdAt: { $gte: sevenDaysAgo } 
    });
    const recentProjects = await Project.countDocuments({ 
      createdAt: { $gte: sevenDaysAgo } 
    });
    const recentTasks = await Task.countDocuments({ 
      createdAt: { $gte: sevenDaysAgo } 
    });

    res.json({
      success: true,
      statistics: {
        contacts: {
          total: totalContacts,
          leads: leadsCount,
          prospects: prospectsCount,
          active: activeContactsCount,
          recent: recentContacts
        },
        projects: {
          total: totalProjects,
          planning: planningProjects,
          inProgress: inProgressProjects,
          completed: completedProjects,
          recent: recentProjects
        },
        tasks: {
          total: totalTasks,
          todo: todoTasks,
          inProgress: inProgressTasks,
          completed: completedTasks,
          recent: recentTasks
        },
        users: {
          total: totalUsers,
          active: activeUsers
        }
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// Get contacts by status
router.get('/contacts/status', authenticateToken, async (req, res) => {
  try {
    const contactsByStatus = await Contact.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: contactsByStatus
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// Get projects by status
router.get('/projects/status', authenticateToken, async (req, res) => {
  try {
    const projectsByStatus = await Project.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: projectsByStatus
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// Get tasks by status
router.get('/tasks/status', authenticateToken, async (req, res) => {
  try {
    const tasksByStatus = await Task.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: tasksByStatus
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// Get monthly project trends
router.get('/projects/monthly', authenticateToken, async (req, res) => {
  try {
    const monthlyProjects = await Project.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    res.json({
      success: true,
      data: monthlyProjects
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

// Get top performing users
router.get('/users/performance', authenticateToken, async (req, res) => {
  try {
    const userPerformance = await Task.aggregate([
      {
        $group: {
          _id: '$assignedTo',
          completedTasks: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          totalTasks: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      },
      {
        $project: {
          userName: '$user.name',
          userEmail: '$user.email',
          completedTasks: 1,
          totalTasks: 1,
          completionRate: {
            $multiply: [
              { $divide: ['$completedTasks', '$totalTasks'] },
              100
            ]
          }
        }
      },
      {
        $sort: { completionRate: -1 }
      }
    ]);

    res.json({
      success: true,
      data: userPerformance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Sunucu hatası' });
  }
});

module.exports = router;
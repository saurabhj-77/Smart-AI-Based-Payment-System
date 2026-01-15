// File: src/screens/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  IconButton,
  Button,
  Stack,
  Divider,
  Tooltip,
  Avatar,
  alpha,
  Paper,
  CircularProgress,
  Badge,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Fade,
  Zoom,
  Grow,
  Grid,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Security as SecurityIcon,
  Payment as PaymentIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Refresh as RefreshIcon,
  Notifications as NotificationsIcon,
  ArrowForward as ArrowForwardIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  Timeline as TimelineIcon,
  Analytics as AnalyticsIcon,
  AccountBalance as AccountBalanceIcon,
  Speed as SpeedIcon,
  Shield as ShieldIcon,
  VerifiedUser as VerifiedUserIcon,
  MoreVert as MoreVertIcon,
  Flag as FlagIcon,
  Block as BlockIcon,
  PlayCircleOutline as PlayCircleOutlineIcon,
  PauseCircleOutline as PauseCircleOutlineIcon,
  Settings as SettingsIcon,
  TrendingFlat as TrendingFlatIcon,
  AutoAwesome as AutoAwesomeIcon,
  RocketLaunch as RocketLaunchIcon,
  Insights as InsightsIcon,
} from '@mui/icons-material';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, AreaChart, Area, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';

// Custom styled components
const GlassCard = ({ children, sx, ...props }) => (
  <Card
    sx={{
      backdropFilter: 'blur(20px)',
      backgroundColor: alpha('#ffffff', 0.85),
      border: '1px solid',
      borderColor: alpha('#000000', 0.08),
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      borderRadius: 3,
      overflow: 'hidden',
      position: 'relative',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 48px 0 rgba(31, 38, 135, 0.12)',
        borderColor: alpha('#3b82f6', 0.2),
      },
      ...sx,
    }}
    {...props}
  >
    {children}
  </Card>
);

const GradientBadge = ({ children, color = 'primary', sx }) => (
  <Box
    sx={{
      background: `linear-gradient(135deg, ${alpha('#3b82f6', 0.9)} 0%, ${alpha('#7c3aed', 0.9)} 100%)`,
      color: 'white',
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '0.75rem',
      fontWeight: 700,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 0.5,
      ...sx,
    }}
  >
    {children}
  </Box>
);

// Animation wrapper components
const FadeIn = ({ children, delay = 0 }) => (
  <Grow in={true} style={{ transformOrigin: '0 0 0' }} timeout={800}>
    <div style={{ transitionDelay: `${delay}ms` }}>{children}</div>
  </Grow>
);

const StaggerContainer = ({ children, stagger = 100 }) => (
  <Box>
    {React.Children.map(children, (child, index) =>
      React.cloneElement(child, { delay: index * stagger })
    )}
  </Box>
);

// Generate and manage mock data in localStorage
const initializeDashboardData = () => {
  const savedData = localStorage.getItem('aiPaymentDashboardData');
  const lastUpdated = localStorage.getItem('dashboardLastUpdated');
  const oneHourAgo = Date.now() - 3600000;

  if (savedData && lastUpdated && parseInt(lastUpdated) > oneHourAgo) {
    return JSON.parse(savedData);
  }

  // Generate fresh mock data
  const transactions = Array.from({ length: 48 }, (_, i) => ({
    id: `TXN-${10000 + i}`,
    invoiceId: `INV-${20000 + i}`,
    vendor: ['Amazon AWS', 'Microsoft Azure', 'Google Cloud', 'Adobe Creative', 'Salesforce', 'Zoom', 'Slack', 'Twilio', 'Stripe', 'Shopify'][Math.floor(Math.random() * 10)],
    amount: parseFloat((Math.random() * 15000 + 500).toFixed(2)),
    date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: ['completed', 'pending', 'flagged', 'blocked'][Math.floor(Math.random() * 4)],
    riskScore: Math.floor(Math.random() * 100),
    riskLevel: (() => {
      const score = Math.floor(Math.random() * 100);
      if (score >= 85) return 'critical';
      if (score >= 70) return 'high';
      if (score >= 50) return 'medium';
      return 'low';
    })(),
    aiConfidence: Math.floor(Math.random() * 20) + 80,
    duplicateProbability: Math.random() * 25,
    anomalyScore: Math.random() * 100,
    category: ['Software', 'Hardware', 'Services', 'Marketing', 'Utilities'][Math.floor(Math.random() * 5)],
    paymentMethod: ['Credit Card', 'Bank Transfer', 'PayPal', 'Check'][Math.floor(Math.random() * 4)],
    location: ['US', 'UK', 'Germany', 'Japan', 'Australia'][Math.floor(Math.random() * 5)],
    device: ['Desktop', 'Mobile', 'API'][Math.floor(Math.random() * 3)],
  }));

  const fraudAlerts = Array.from({ length: 12 }, (_, i) => ({
    id: `ALERT-${3000 + i}`,
    transactionId: transactions[Math.floor(Math.random() * transactions.length)].id,
    type: ['Duplicate Payment', 'Unusual Amount', 'Suspicious Vendor', 'Anomaly Detected', 'Pattern Match'][Math.floor(Math.random() * 5)],
    severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
    detectedAt: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
    status: ['pending', 'investigating', 'resolved', 'false-positive'][Math.floor(Math.random() * 4)],
    confidence: Math.floor(Math.random() * 30) + 70,
    description: `AI detected ${['unusual payment pattern for this vendor', 'potential duplicate invoice payment', 'suspicious login location mismatch', 'anomalous transaction amount compared to history'][Math.floor(Math.random() * 4)]}`,
    actionRequired: Math.random() > 0.5,
  }));

  const aiMetrics = {
    fraudDetectionAccuracy: 94.7,
    duplicatePreventionRate: 98.3,
    falsePositiveRate: 1.8,
    modelConfidence: 92.5,
    totalAlerts: fraudAlerts.filter(a => a.status === 'pending').length,
    preventedFraud: transactions.filter(t => t.status === 'blocked').length,
    avgProcessingTime: 1.8,
    learningIterations: 1562,
    modelVersion: 'v2.1.4',
    lastTraining: new Date(Date.now() - 86400000).toISOString(),
  };

  const recentActivities = Array.from({ length: 8 }, (_, i) => ({
    id: `ACT-${4000 + i}`,
    user: ['John Smith', 'Emma Wilson', 'AI System', 'Michael Chen', 'Sarah Johnson'][Math.floor(Math.random() * 5)],
    action: ['approved payment', 'flagged transaction', 'blocked fraud', 'reviewed alert', 'updated rules', 'trained model'][Math.floor(Math.random() * 6)],
    target: `Transaction ${transactions[Math.floor(Math.random() * transactions.length)].id}`,
    timestamp: new Date(Date.now() - Math.random() * 3 * 60 * 60 * 1000).toISOString(),
    details: `${['Duplicate payment prevented using pattern matching', 'False positive marked for model improvement', 'Risk threshold adjusted based on new patterns', 'AI model retrained with latest data'][Math.floor(Math.random() * 4)]}`,
    icon: Math.random() > 0.5 ? 'flag' : 'shield',
  }));

  const systemMetrics = {
    totalProcessed: transactions.length,
    totalAmount: transactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2),
    avgTransactionValue: (transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length).toFixed(2),
    successfulPayments: transactions.filter(t => t.status === 'completed').length,
    flaggedPayments: transactions.filter(t => t.status === 'flagged').length,
    blockedPayments: transactions.filter(t => t.status === 'blocked').length,
    processingSpeed: '2.1s avg',
    uptime: '99.98%',
  };

  const dashboardData = {
    transactions,
    aiMetrics,
    fraudAlerts,
    recentActivities,
    systemMetrics,
    lastUpdated: new Date().toISOString(),
  };

  localStorage.setItem('aiPaymentDashboardData', JSON.stringify(dashboardData));
  localStorage.setItem('dashboardLastUpdated', Date.now().toString());
  
  return dashboardData;
};

// Helper functions
const getSeverityColor = (severity) => {
  const colors = {
    critical: '#ef4444',
    high: '#f59e0b',
    medium: '#3b82f6',
    low: '#10b981',
  };
  return colors[severity] || '#94a3b8';
};

const getRiskColor = (score) => {
  if (score >= 85) return '#ef4444';
  if (score >= 70) return '#f59e0b';
  if (score >= 50) return '#3b82f6';
  return '#10b981';
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Custom Components
const MetricCard = ({
  title,
  value,
  change,
  icon,
  color,
  subtitle,
  loading = false,
  trendIcon = 'up',
}) => (
  <FadeIn>
    <GlassCard>
      <CardContent sx={{ p: 3, position: 'relative' }}>
        {/* Decorative accent */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: `linear-gradient(90deg, ${alpha(color, 0.8)} 0%, ${alpha(color, 0.2)} 100%)`,
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
          }}
        />
        
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 2,
            position: 'relative',
          }}
        >
          {/* TEXT SECTION */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                color: 'text.secondary',
                mb: 1.5,
                fontSize: 18,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              {title}
            </Typography>

            {loading ? (
              <LinearProgress sx={{ height: 8, borderRadius: 4, bgcolor: alpha(color, 0.1) }} />
            ) : (
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  color: 'text.primary',
                  lineHeight: 1.2,
                  mb: 1,
                  background: `linear-gradient(135deg, ${color} 0%, ${alpha(color, 0.7)} 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {value}
              </Typography>
            )}

            <Typography
              variant="body2"
              sx={{
                fontWeight: 500,
                color: 'text.secondary',
                fontSize: 16,
              }}
            >
              {subtitle}
            </Typography>
          </Box>

          {/* ICON SECTION */}
          <Box
            sx={{
              position: 'relative',
              width: 56,
              height: 56,
              borderRadius: 2.5,
              background: `linear-gradient(135deg, ${alpha(color, 0.15)} 0%, ${alpha(color, 0.05)} 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1px solid ${alpha(color, 0.2)}`,
              boxShadow: `0 4px 12px ${alpha(color, 0.1)}`,
            }}
          >
            {icon}
          </Box>
        </Box>

        {/* CHANGE INDICATOR */}
        {!loading && change !== undefined && (
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center',
            mt: 2,
            pt: 2,
            borderTop: `1px solid ${alpha('#000000', 0.06)}`,
          }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 28,
                height: 28,
                borderRadius: '50%',
                bgcolor: change > 0 ? alpha('#10b981', 0.1) : alpha('#ef4444', 0.1),
                mr: 1.5,
              }}
            >
              {trendIcon === 'up' ? (
                <TrendingUpIcon sx={{ 
                  fontSize: 16, 
                  color: change > 0 ? '#10b981' : '#ef4444' 
                }} />
              ) : trendIcon === 'flat' ? (
                <TrendingFlatIcon sx={{ fontSize: 16, color: '#64748b' }} />
              ) : (
                <TrendingDownIcon sx={{ fontSize: 16, color: '#ef4444' }} />
              )}
            </Box>
            <Box>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  color: change > 0 ? '#10b981' : '#ef4444',
                  fontSize: 16,
                  display: 'block',
                }}
              >
                {change > 0 ? '+' : ''}{change}%
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontSize: 16,
                }}
              >
                vs last month
              </Typography>
            </Box>
          </Box>
        )}
      </CardContent>
    </GlassCard>
  </FadeIn>
);

const RiskMeter = ({ value, label, color, size = 'medium', showPercentage = true }) => {
  const theme = useTheme();
  
  return (
    <Box sx={{ position: 'relative', width: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          {label}
        </Typography>
        {showPercentage && (
          <Typography variant="body2" fontWeight={700} color={color}>
            {value}%
          </Typography>
        )}
      </Box>
      <Box sx={{ 
        position: 'relative', 
        height: size === 'large' ? 12 : 8, 
        bgcolor: theme.palette.mode === 'dark' ? alpha('#ffffff', 0.06) : alpha('#000000', 0.04),
        borderRadius: 6, 
        overflow: 'hidden',
        boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)',
      }}>
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: `${value}%`,
            background: `linear-gradient(90deg, ${color} 0%, ${alpha(color, 0.8)} 100%)`,
            borderRadius: 6,
            transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: `0 0 8px ${alpha(color, 0.3)}`,
          }}
        />
        {[25, 50, 75, 100].map((position) => (
          <Box 
            key={position}
            sx={{ 
              position: 'absolute', 
              top: 0, 
              left: `${position}%`, 
              width: 1, 
              height: '100%', 
              bgcolor: theme.palette.mode === 'dark' ? alpha('#ffffff', 0.1) : alpha('#000000', 0.08) 
            }} 
          />
        ))}
      </Box>
      {!showPercentage && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
          {['0%', '25%', '50%', '75%', '100%'].map((label, index) => (
            <Typography key={index} variant="caption" color="text.secondary">
              {label}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
};

const AlertCard = ({ alert, onAction, index }) => {
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMenuOpen = (event) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const handleAction = (action) => {
    onAction(alert.id, action);
    handleMenuClose();
  };

  const severityColor = getSeverityColor(alert.severity);
  const severityLightColor = alpha(severityColor, 0.08);

  return (
    <FadeIn delay={index * 50}>
      <Card 
        sx={{ 
          mb: 2,
          borderRadius: 2,
          border: `1px solid ${alpha(severityColor, 0.2)}`,
          background: `linear-gradient(135deg, ${severityLightColor} 0%, ${alpha('#ffffff', 0.8)} 100%)`,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
          '&:hover': { 
            boxShadow: `0 8px 24px ${alpha(severityColor, 0.15)}`,
          }
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent sx={{ py: 2, px: 3, '&:last-child': { pb: 2 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box sx={{ flex: 1, mr: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: severityColor,
                    boxShadow: `0 0 8px ${severityColor}`,
                  }}
                />
                <Typography variant="subtitle2" fontWeight="700" color="text.primary">
                  {alert.type}
                </Typography>
                <Chip
                  label={alert.severity}
                  size="small"
                  sx={{
                    bgcolor: alpha(severityColor, 0.1),
                    color: severityColor,
                    fontSize: '0.7rem',
                    height: 24,
                    fontWeight: 700,
                    border: `1px solid ${alpha(severityColor, 0.3)}`,
                  }}
                />
                {alert.actionRequired && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      bgcolor: alpha('#ef4444', 0.1),
                      color: '#ef4444',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    <WarningIcon sx={{ fontSize: 14 }} />
                    Action Required
                  </Box>
                )}
              </Box>
              <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 1.5, lineHeight: 1.6 }}>
                {alert.description}
              </Typography>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 1,
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <AnalyticsIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                    <Typography variant="caption" fontWeight={600} color="text.secondary">
                      {alert.confidence}% confidence
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    {formatDate(alert.detectedAt)}
                  </Typography>
                </Box>
                <Typography 
                  variant="caption" 
                  fontWeight={600}
                  sx={{
                    color: 'primary.main',
                    bgcolor: alpha('#3b82f6', 0.08),
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 1,
                  }}
                >
                  {alert.transactionId}
                </Typography>
              </Box>
            </Box>
            <Box>
              <IconButton 
                size="small" 
                onClick={handleMenuOpen}
                sx={{
                  bgcolor: alpha('#000000', 0.04),
                  '&:hover': {
                    bgcolor: alpha('#000000', 0.08),
                  }
                }}
              >
                <MoreVertIcon sx={{ fontSize: 20 }} />
              </IconButton>
              <Menu
                anchorEl={menuAnchor}
                open={Boolean(menuAnchor)}
                onClose={handleMenuClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                PaperProps={{
                  sx: {
                    borderRadius: 2,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                    minWidth: 180,
                  }
                }}
              >
                <MenuItem onClick={() => handleAction('investigate')}>
                  <ListItemIcon><FlagIcon fontSize="small" color="primary" /></ListItemIcon>
                  <ListItemText primary="Investigate" primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }} />
                </MenuItem>
                <MenuItem onClick={() => handleAction('resolve')}>
                  <ListItemIcon><CheckCircleIcon fontSize="small" color="success" /></ListItemIcon>
                  <ListItemText primary="Mark as Resolved" primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }} />
                </MenuItem>
                <MenuItem onClick={() => handleAction('false-positive')}>
                  <ListItemIcon><BlockIcon fontSize="small" color="error" /></ListItemIcon>
                  <ListItemText primary="Mark as False Positive" primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }} />
                </MenuItem>
              </Menu>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </FadeIn>
  );
};

const Dashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [timeRange, setTimeRange] = useState('7d');
  const [aiModelActive, setAiModelActive] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      const data = initializeDashboardData();
      setDashboardData(data);
      setIsLoading(false);
    }, 800);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    localStorage.removeItem('aiPaymentDashboardData');
    setTimeout(() => {
      loadDashboardData();
      setIsRefreshing(false);
    }, 1200);
  };

  const handleAlertAction = (alertId, action) => {
    const updatedAlerts = dashboardData.fraudAlerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'resolved' } : alert
    );
    
    const updatedData = {
      ...dashboardData,
      fraudAlerts: updatedAlerts,
      aiMetrics: {
        ...dashboardData.aiMetrics,
        totalAlerts: updatedAlerts.filter(a => a.status === 'pending').length,
      }
    };
    
    setDashboardData(updatedData);
    localStorage.setItem('aiPaymentDashboardData', JSON.stringify(updatedData));
    
    // Show success feedback
    console.log(`Alert ${alertId} marked as ${action}`);
  };

  const toggleAiModel = () => {
    setAiModelActive(!aiModelActive);
  };

  if (isLoading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '80vh',
        bgcolor: 'background.default',
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
      }}>
        <Zoom in={true}>
          <Box sx={{ textAlign: 'center', maxWidth: 400 }}>
            <Box
              sx={{
                position: 'relative',
                display: 'inline-block',
                mb: 4,
              }}
            >
              <CircularProgress 
                size={80} 
                thickness={4} 
                sx={{ 
                  color: 'primary.main',
                  animation: 'pulse 2s ease-in-out infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.6 },
                  }
                }} 
              />
              <AutoAwesomeIcon 
                sx={{ 
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  fontSize: 32,
                  color: 'primary.main',
                }} 
              />
            </Box>
            <Typography variant="h5" fontWeight={700} color="text.primary" gutterBottom>
              Initializing AI Systems
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Loading intelligent fraud detection algorithms...
            </Typography>
            <LinearProgress 
              sx={{ 
                mt: 3, 
                height: 6, 
                borderRadius: 3,
                bgcolor: alpha('#3b82f6', 0.1),
                '& .MuiLinearProgress-bar': {
                  background: 'linear-gradient(90deg, #3b82f6 0%, #7c3aed 100%)',
                  borderRadius: 3,
                }
              }} 
            />
          </Box>
        </Zoom>
      </Box>
    );
  }

  const { aiMetrics, systemMetrics, fraudAlerts, recentActivities, transactions } = dashboardData;

  // Prepare chart data
  const riskDistribution = [
    { name: 'Low', value: transactions.filter(t => t.riskScore < 50).length, color: '#10b981' },
    { name: 'Medium', value: transactions.filter(t => t.riskScore >= 50 && t.riskScore < 70).length, color: '#3b82f6' },
    { name: 'High', value: transactions.filter(t => t.riskScore >= 70 && t.riskScore < 85).length, color: '#f59e0b' },
    { name: 'Critical', value: transactions.filter(t => t.riskScore >= 85).length, color: '#ef4444' },
  ];

  const weeklyData = [
    { day: 'Mon', transactions: 42, fraudAlerts: 3, blocked: 1 },
    { day: 'Tue', transactions: 38, fraudAlerts: 2, blocked: 0 },
    { day: 'Wed', transactions: 45, fraudAlerts: 5, blocked: 2 },
    { day: 'Thu', transactions: 51, fraudAlerts: 4, blocked: 1 },
    { day: 'Fri', transactions: 48, fraudAlerts: 3, blocked: 1 },
    { day: 'Sat', transactions: 32, fraudAlerts: 1, blocked: 0 },
    { day: 'Sun', transactions: 28, fraudAlerts: 2, blocked: 0 },
  ];

  const activeAlerts = fraudAlerts.filter(a => a.status === 'pending');
  const highRiskTransactions = transactions.filter(t => t.riskScore >= 70).slice(0, 4);

  // Radial chart data for AI performance
  const aiPerformanceData = [
    {
      name: 'AI Performance',
      value: aiMetrics.modelConfidence,
      fill: 'url(#aiPerformanceGradient)',
    },
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)',
      pb: 6,
      position: 'relative',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '350px',
        background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #7c3aed 100%)',
        zIndex: 0,
        borderBottomLeftRadius: '32px',
        borderBottomRightRadius: '32px',
      }
    }}>
      {/* Header */}
      <FadeIn>
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ 
            p: { xs: 3, md: 4 }, 
            mb: 3,
            maxWidth: '2000px',
            mx: 'auto',
          }}>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', md: 'row' }, 
              justifyContent: 'space-between', 
              alignItems: { xs: 'flex-start', md: 'center' }, 
              gap: 3,
              mb: 3,
              color: 'white',
            }}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                  <RocketLaunchIcon sx={{ fontSize: 32, opacity: 0.9 }} />
                  <Typography variant="h4" fontWeight="800" sx={{ textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    AI Payment Intelligence
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 400, maxWidth: 600 }}>
                  Real-time fraud detection & intelligent payment monitoring powered by machine learning
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <Tooltip title={aiModelActive ? "Pause AI Monitoring" : "Resume AI Monitoring"}>
                  <IconButton 
                    onClick={toggleAiModel} 
                    sx={{ 
                      color: 'white',
                      bgcolor: alpha('#ffffff', 0.1),
                      '&:hover': { 
                        bgcolor: alpha('#ffffff', 0.2),
                        transform: 'scale(1.1)',
                      },
                      transition: 'all 0.2s ease',
                      width: 48,
                      height: 48,
                    }}
                  >
                    {aiModelActive ? <PauseCircleOutlineIcon /> : <PlayCircleOutlineIcon />}
                  </IconButton>
                </Tooltip>
                <Tooltip title="Refresh Data">
                  <IconButton 
                    onClick={handleRefresh} 
                    disabled={isRefreshing}
                    sx={{ 
                      color: 'white',
                      bgcolor: alpha('#ffffff', 0.1),
                      '&:hover': { 
                        bgcolor: alpha('#ffffff', 0.2),
                        transform: isRefreshing ? 'none' : 'rotate(180deg)',
                      },
                      transition: 'all 0.5s ease',
                      width: 48,
                      height: 48,
                    }}
                  >
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
                <Button
                  variant="contained"
                  startIcon={<NotificationsIcon />}
                  sx={{ 
                    bgcolor: 'white', 
                    color: 'primary.main',
                    fontWeight: 700,
                    px: 3,
                    py: 1,
                    borderRadius: 2,
                    '&:hover': { 
                      bgcolor: 'grey.50',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    },
                    transition: 'all 0.3s ease',
                    height: 48,
                  }}
                >
                  <Badge 
                    badgeContent={activeAlerts.length} 
                    color="error"
                    sx={{ 
                      '& .MuiBadge-badge': { 
                        fontSize: '0.75rem', 
                        height: 20, 
                        minWidth: 20,
                        fontWeight: 700,
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      Alerts
                    </Box>
                  </Badge>
                </Button>
              </Box>
            </Box>

            <Box sx={{ 
              display: 'flex', 
              gap: 2, 
              flexWrap: 'wrap',
              justifyContent: { xs: 'center', md: 'flex-start' },
            }}>
              <GradientBadge>
                <ShieldIcon sx={{ fontSize: 14 }} />
                AI Model: {aiMetrics.modelVersion}
              </GradientBadge>
              <GradientBadge color={aiModelActive ? 'success' : 'warning'}>
                {aiModelActive ? <VerifiedUserIcon sx={{ fontSize: 14 }} /> : <ErrorIcon sx={{ fontSize: 14 }} />}
                Status: {aiModelActive ? 'Active' : 'Paused'}
              </GradientBadge>
              <GradientBadge>
                <SpeedIcon sx={{ fontSize: 14 }} />
                Processing: {systemMetrics.processingSpeed}
              </GradientBadge>
              <GradientBadge>
                <AccountBalanceIcon sx={{ fontSize: 14 }} />
                Uptime: {systemMetrics.uptime}
              </GradientBadge>
            </Box>
          </Box>
        </Box>
      </FadeIn>

      {/* Main Content */}
      <Box sx={{ 
        px: { xs: 2, sm: 3, md: 4 }, 
        position: 'relative', 
        zIndex: 1,
        maxWidth: '2000px',
        mx: 'auto',
      }}>
        {/* Key Metrics */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            mb: 3,
          }}>
            <Box>
              <Typography variant="h5" fontWeight="700" gutterBottom>
                Key Performance Indicators
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Real-time metrics powered by AI analysis
              </Typography>
            </Box>
            <InsightsIcon sx={{ 
              fontSize: 40, 
              color: 'primary.main',
              opacity: 0.8,
            }} />
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Total Processed"
                value={systemMetrics.totalProcessed}
                change={8.3}
                icon={<PaymentIcon sx={{ fontSize: 28, color: '#2563eb' }} />}
                color="#2563eb"
                subtitle={`${formatCurrency(systemMetrics.totalAmount)} total`}
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Fraud Prevented"
                value={aiMetrics.preventedFraud}
                change={15.2}
                icon={<SecurityIcon sx={{ fontSize: 28, color: '#10b981' }} />}
                color="#10b981"
                subtitle={`${formatCurrency(highRiskTransactions.reduce((sum, t) => sum + t.amount, 0))} saved`}
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="AI Confidence"
                value={`${aiMetrics.modelConfidence}%`}
                change={2.1}
                icon={<AnalyticsIcon sx={{ fontSize: 28, color: '#7c3aed' }} />}
                color="#7c3aed"
                subtitle={`${aiMetrics.fraudDetectionAccuracy}% detection accuracy`}
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Active Alerts"
                value={activeAlerts.length}
                change={-5.7}
                icon={<WarningIcon sx={{ fontSize: 28, color: '#ef4444' }} />}
                color="#ef4444"
                subtitle={`${fraudAlerts.filter(a => a.actionRequired).length} require action`}
                trendIcon="down"
              />
            </Grid>
          </Grid>
        </Box>

        {/* Charts Section */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={3}>
            {/* Risk Distribution Chart */}
            <Grid item xs={12} lg={8}>
              <FadeIn delay={200}>
                <GlassCard sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                      <Box>
                        <Typography variant="h6" fontWeight="700" gutterBottom>
                          Risk Distribution
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Transaction risk levels across all payments
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ 
                          width: 12, 
                          height: 12, 
                          borderRadius: '50%', 
                          bgcolor: '#10b981',
                          animation: 'pulse 2s infinite',
                        }} />
                        <Typography variant="caption" fontWeight={600} color="text.secondary">
                          Real-time
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ height: 300 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <defs>
                            {riskDistribution.map((entry, index) => (
                              <linearGradient key={`gradient-${index}`} id={`gradient-${index}`}>
                                <stop offset="0%" stopColor={entry.color} stopOpacity={0.9} />
                                <stop offset="100%" stopColor={entry.color} stopOpacity={0.6} />
                              </linearGradient>
                            ))}
                          </defs>
                          <Pie
                            data={riskDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={1}
                            dataKey="value"
                            label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(1)}%)`}
                            labelLine={false}
                          >
                            {riskDistribution.map((entry, index) => (
                              <Cell 
                                key={`cell-${index}`} 
                                fill={`url(#gradient-${index})`}
                                strokeWidth={2}
                                stroke={alpha('#ffffff', 0.8)}
                              />
                            ))}
                          </Pie>
                          <RechartsTooltip 
                            formatter={(value) => [`${value} transactions`, 'Count']}
                            contentStyle={{ 
                              borderRadius: 8, 
                              border: 'none', 
                              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                              background: alpha('#ffffff', 0.9),
                              backdropFilter: 'blur(10px)',
                            }}
                          />
                          <Legend 
                            verticalAlign="bottom" 
                            height={36}
                            formatter={(value) => (
                              <span style={{ 
                                fontWeight: 600, 
                                fontSize: '0.875rem',
                                color: theme.palette.text.secondary,
                              }}>
                                {value}
                              </span>
                            )}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </Box>
                  </CardContent>
                </GlassCard>
              </FadeIn>
            </Grid>

            {/* AI Performance Radial Chart */}
            <Grid item xs={12} lg={4}>
              <FadeIn delay={300}>
                <GlassCard sx={{ 
                  height: '100%',
                  background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(124, 58, 237, 0.05) 100%)',
                }}>
                  <CardContent sx={{ 
                    p: 3, 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Typography variant="h6" fontWeight="700" gutterBottom align="center">
                      AI Model Confidence
                    </Typography>
                    <Typography variant="body2" color="text.secondary" align="center" gutterBottom>
                      Current performance score
                    </Typography>
                    
                    <Box sx={{ position: 'relative', width: '100%', height: 200, my: 2 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <RadialBarChart 
                          innerRadius="40%" 
                          outerRadius="100%" 
                          data={aiPerformanceData} 
                          startAngle={90} 
                          endAngle={90 + (aiMetrics.modelConfidence / 100) * 360}
                        >
                          <defs>
                            <linearGradient id="aiPerformanceGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                              <stop offset="100%" stopColor="#7c3aed" stopOpacity={1} />
                            </linearGradient>
                          </defs>
                          <PolarAngleAxis
                            type="number"
                            domain={[0, 100]}
                            angleAxisId={0}
                            tick={false}
                          />
                          <RadialBar
                            background={{ fill: alpha('#000000', 0.04) }}
                            dataKey="value"
                            cornerRadius={10}
                          />
                        </RadialBarChart>
                      </ResponsiveContainer>
                      <Box sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center',
                      }}>
                        <Typography variant="h2" fontWeight={700} sx={{
                          background: 'linear-gradient(135deg, #3b82f6 0%, #7c3aed 100%)',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          fontSize:16
                        }}>
                          {aiMetrics.modelConfidence}%
                        </Typography>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} fontSize={16}>
                          Confidence Score
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Box sx={{ width: '100%', mt: 3 }}>
                      <RiskMeter
                        value={aiMetrics.fraudDetectionAccuracy}
                        label="Detection Accuracy"
                        color="#10b981"
                        size="large"
                      />
                    </Box>
                  </CardContent>
                </GlassCard>
              </FadeIn>
            </Grid>
          </Grid>
        </Box>

        {/* AI Performance & Alerts */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={3}>
            {/* AI Performance Metrics */}
            <Grid item xs={12} lg={8}>
              <FadeIn delay={400}>
                <GlassCard sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" fontWeight="700" gutterBottom sx={{ mb: 3 }}>
                      AI Performance Metrics
                    </Typography>
                    
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={6}>
                        <Box sx={{ 
                          p: 2.5, 
                          borderRadius: 2,
                          bgcolor: alpha('#10b981', 0.04),
                          border: `1px solid ${alpha('#10b981', 0.1)}`,
                        }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                            <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                              Fraud Detection Accuracy
                            </Typography>
                            <Chip 
                              label={`${aiMetrics.fraudDetectionAccuracy}%`} 
                              size="small" 
                              sx={{ 
                                bgcolor: alpha('#10b981', 0.1), 
                                color: '#10b981',
                                fontWeight: 700,
                              }}
                            />
                          </Box>
                          <RiskMeter
                            value={aiMetrics.fraudDetectionAccuracy}
                            label=""
                            color="#10b981"
                            size="large"
                            showPercentage={false}
                          />
                        </Box>
                      </Grid>
                      
                      <Grid item xs={12} md={6}>
                        <Box sx={{ 
                          p: 2.5, 
                          borderRadius: 2,
                          bgcolor: alpha('#3b82f6', 0.04),
                          border: `1px solid ${alpha('#3b82f6', 0.1)}`,
                        }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                            <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                              Duplicate Prevention Rate
                            </Typography>
                            <Chip 
                              label={`${aiMetrics.duplicatePreventionRate}%`} 
                              size="small" 
                              sx={{ 
                                bgcolor: alpha('#3b82f6', 0.1), 
                                color: '#3b82f6',
                                fontWeight: 700,
                              }}
                            />
                          </Box>
                          <RiskMeter
                            value={aiMetrics.duplicatePreventionRate}
                            label=""
                            color="#3b82f6"
                            size="large"
                            showPercentage={false}
                          />
                        </Box>
                      </Grid>
                      
                      <Grid item xs={12} md={6}>
                        <Box sx={{ 
                          p: 2.5, 
                          borderRadius: 2,
                          bgcolor: alpha('#7c3aed', 0.04),
                          border: `1px solid ${alpha('#7c3aed', 0.1)}`,
                        }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                            <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                              True Positive Rate
                            </Typography>
                            <Chip 
                              label={`${100 - aiMetrics.falsePositiveRate}%`} 
                              size="small" 
                              sx={{ 
                                bgcolor: alpha('#7c3aed', 0.1), 
                                color: '#7c3aed',
                                fontWeight: 700,
                              }}
                            />
                          </Box>
                          <RiskMeter
                            value={100 - aiMetrics.falsePositiveRate}
                            label=""
                            color="#7c3aed"
                            size="large"
                            showPercentage={false}
                          />
                        </Box>
                      </Grid>
                      
                      <Grid item xs={12} md={6}>
                        <Box sx={{ 
                          p: 2.5, 
                          borderRadius: 2,
                          bgcolor: alpha('#f59e0b', 0.04),
                          border: `1px solid ${alpha('#f59e0b', 0.1)}`,
                        }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                            <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                              Processing Speed
                            </Typography>
                            <Chip 
                              label={systemMetrics.processingSpeed} 
                              size="small" 
                              sx={{ 
                                bgcolor: alpha('#f59e0b', 0.1), 
                                color: '#f59e0b',
                                fontWeight: 700,
                              }}
                            />
                          </Box>
                          <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            height: 36,
                          }}>
                            <TimelineIcon sx={{ color: '#f59e0b', mr: 1 }} />
                            <Typography variant="h6" fontWeight={700} color="#f59e0b">
                              {systemMetrics.processingSpeed}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 2,
                    }}>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                          AI Learning Progress
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {aiMetrics.learningIterations.toLocaleString()} iterations completed
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AutoAwesomeIcon sx={{ color: 'primary.main' }} />
                        <Typography variant="subtitle2" fontWeight={700} color="primary.main">
                          Model v{aiMetrics.modelVersion}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </GlassCard>
              </FadeIn>
            </Grid>

            {/* Active Alerts */}
            <Grid item xs={12} lg={4}>
              <FadeIn delay={500}>
                <GlassCard sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                      <Box>
                        <Typography variant="h6" fontWeight="700" gutterBottom>
                          Active Fraud Alerts
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Requires immediate attention
                        </Typography>
                      </Box>
                      <Box sx={{ 
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        bgcolor: alpha('#ef4444', 0.1),
                      }}>
                        <Badge 
                          badgeContent={activeAlerts.length} 
                          color="error"
                          sx={{ 
                            '& .MuiBadge-badge': { 
                              fontSize: '0.75rem', 
                              height: 24, 
                              minWidth: 24,
                              fontWeight: 700,
                            }
                          }}
                        >
                          <WarningIcon sx={{ color: '#ef4444' }} />
                        </Badge>
                      </Box>
                    </Box>
                    
                    <Box sx={{ flex: 1, overflow: 'auto', pr: 1, minHeight: 300 }}>
                      {activeAlerts.length > 0 ? (
                        <StaggerContainer stagger={50}>
                          {activeAlerts.map((alert, index) => (
                            <AlertCard
                              key={alert.id}
                              alert={alert}
                              index={index}
                              onAction={handleAlertAction}
                            />
                          ))}
                        </StaggerContainer>
                      ) : (
                        <Box sx={{ 
                          textAlign: 'center', 
                          py: 8,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          height: '100%',
                        }}>
                          <Box sx={{
                            width: 80,
                            height: 80,
                            borderRadius: '50%',
                            bgcolor: alpha('#10b981', 0.1),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 3,
                          }}>
                            <CheckCircleIcon sx={{ fontSize: 48, color: '#10b981' }} />
                          </Box>
                          <Typography variant="h6" fontWeight={600} color="text.primary" gutterBottom>
                            No Active Alerts
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            All systems are secure. AI is actively monitoring transactions.
                          </Typography>
                        </Box>
                      )}
                    </Box>
                    
                    {activeAlerts.length > 0 && (
                      <Button
                        fullWidth
                        variant="outlined"
                        endIcon={<ArrowForwardIcon />}
                        sx={{ 
                          mt: 3,
                          py: 1.5,
                          borderRadius: 2,
                          fontWeight: 700,
                          borderWidth: 2,
                          '&:hover': {
                            borderWidth: 2,
                            transform: 'translateY(-2px)',
                            boxShadow: '0 8px 24px rgba(59, 130, 246, 0.2)',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        View All Alerts in Detail
                      </Button>
                    )}
                  </CardContent>
                </GlassCard>
              </FadeIn>
            </Grid>
          </Grid>
        </Box>

        {/* Recent Activity & High Risk Transactions */}
        <Grid container spacing={3}>
          {/* Recent Activity */}
          <Grid item xs={12} lg={8}>
            <FadeIn delay={600}>
              <GlassCard sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                    <Typography variant="h6" fontWeight="700" gutterBottom>
                      Recent System Activity
                    </Typography>
                    <Button
                      variant="text"
                      size="small"
                      endIcon={<ArrowForwardIcon />}
                      sx={{ fontWeight: 700 }}
                    >
                      View All
                    </Button>
                  </Box>
                  
                  <Stack spacing={2}>
                    {recentActivities.map((activity, index) => (
                      <FadeIn key={activity.id} delay={index * 50}>
                        <Box 
                          sx={{ 
                            p: 2,
                            borderRadius: 2,
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 2,
                            transition: 'all 0.2s ease',
                            '&:hover': {
                              bgcolor: alpha('#000000', 0.02),
                              transform: 'translateX(4px)',
                            }
                          }}
                        >
                          <Avatar sx={{ 
                            width: 40, 
                            height: 40, 
                            borderRadius: 2,
                            bgcolor: activity.icon === 'flag' ? alpha('#f59e0b', 0.1) : alpha('#3b82f6', 0.1),
                            color: activity.icon === 'flag' ? '#f59e0b' : '#3b82f6',
                            fontSize: 20,
                          }}>
                            {activity.icon === 'flag' ? <FlagIcon /> : <ShieldIcon />}
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                              <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                                {activity.user} {activity.action}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {formatDate(activity.timestamp)}
                              </Typography>
                            </Box>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                              {activity.details}
                            </Typography>
                            <Typography variant="caption" fontWeight={600} color="primary.main">
                              {activity.target}
                            </Typography>
                          </Box>
                        </Box>
                        {index < recentActivities.length - 1 && (
                          <Divider sx={{ opacity: 0.5 }} />
                        )}
                      </FadeIn>
                    ))}
                  </Stack>
                </CardContent>
              </GlassCard>
            </FadeIn>
          </Grid>

          {/* High Risk Transactions */}
          <Grid item xs={12} lg={4}>
            <FadeIn delay={700}>
              <GlassCard sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                    <Typography variant="h6" fontWeight="700" gutterBottom>
                      High Risk Transactions
                    </Typography>
                    <Chip
                      label={`${highRiskTransactions.length} high risk`}
                      color="warning"
                      sx={{ fontWeight: 700 }}
                    />
                  </Box>
                  
                  <Stack spacing={2}>
                    {highRiskTransactions.map((transaction, index) => {
                      const riskColor = getRiskColor(transaction.riskScore);
                      const riskLightColor = alpha(riskColor, 0.08);
                      
                      return (
                        <FadeIn key={transaction.id} delay={index * 50}>
                          <Box
                            sx={{
                              p: 2.5,
                              borderRadius: 2,
                              border: `1px solid ${alpha(riskColor, 0.2)}`,
                              background: `linear-gradient(135deg, ${riskLightColor} 0%, ${alpha('#ffffff', 0.8)} 100%)`,
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                transform: 'translateY(-2px)',
                                boxShadow: `0 8px 24px ${alpha(riskColor, 0.15)}`,
                              }
                            }}
                          >
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                              <Typography variant="subtitle2" fontWeight={700} color="text.primary">
                                {transaction.vendor}
                              </Typography>
                              <Chip
                                label={`${transaction.riskScore} Risk`}
                                size="small"
                                sx={{
                                  bgcolor: alpha(riskColor, 0.1),
                                  color: riskColor,
                                  fontSize: '0.7rem',
                                  height: 24,
                                  fontWeight: 700,
                                  border: `1px solid ${alpha(riskColor, 0.3)}`,
                                }}
                              />
                            </Box>
                            
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                              {transaction.id} • {transaction.paymentMethod}
                            </Typography>
                            
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Box>
                                <Typography variant="caption" color="text.secondary" display="block">
                                  {transaction.location} • {transaction.device}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {formatDate(transaction.date)}
                                </Typography>
                              </Box>
                              <Typography variant="h6" fontWeight={800} color={riskColor}>
                                {formatCurrency(transaction.amount)}
                              </Typography>
                            </Box>
                          </Box>
                        </FadeIn>
                      );
                    })}
                  </Stack>
                  
                  <Button
                    fullWidth
                    variant="outlined"
                    endIcon={<ArrowForwardIcon />}
                    sx={{ 
                      mt: 3,
                      py: 1.5,
                      borderRadius: 2,
                      fontWeight: 700,
                      borderWidth: 2,
                      '&:hover': {
                        borderWidth: 2,
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 24px rgba(59, 130, 246, 0.2)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Review All High Risk Transactions
                  </Button>
                </CardContent>
              </GlassCard>
            </FadeIn>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;
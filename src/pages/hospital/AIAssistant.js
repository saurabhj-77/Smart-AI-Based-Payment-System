// File: src/screens/Transactions.jsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Chip,
  IconButton,
  Button,
  Stack,
  Divider,
  Tooltip,
  Avatar,
  alpha,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Fade,
  Grow,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Checkbox,
  Tabs,
  Tab,
  useTheme,
  useMediaQuery,
  TableFooter,
  LinearProgress,
  Container,
  Grid,
  FormControl,
  InputLabel,
  Select,
  Slider,
  Switch,
  FormControlLabel,
  Breadcrumbs,
  Link,
  List,
  ListItem,
  ListItemAvatar,
  ListItemSecondaryAction,
  CardActions,
  Alert,
  AlertTitle,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Download as DownloadIcon,
  MoreVert as MoreVertIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Security as SecurityIcon,
  Payment as PaymentIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Info as InfoIcon,
  Flag as FlagIcon,
  Block as BlockIcon,
  Refresh as RefreshIcon,
  BarChart as BarChartIcon,
  Timeline as TimelineIcon,
  AccountBalance as AccountBalanceIcon,
  CreditCard as CreditCardIcon,
  Business as BusinessIcon,
  LocationOn as LocationOnIcon,
  DeviceUnknown as DeviceUnknownIcon,
  CalendarToday as CalendarTodayIcon,
  Sort as SortIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  FirstPage as FirstPageIcon,
  LastPage as LastPageIcon,
  KeyboardArrowLeft as KeyboardArrowLeftIcon,
  KeyboardArrowRight as KeyboardArrowRightIcon,
  Analytics as AnalyticsIcon,
  ShowChart as ShowChartIcon,
  Assessment as AssessmentIcon,
  TrendingFlat as TrendingFlatIcon,
  AutoGraph as AutoGraphIcon,
  Psychology as PsychologyIcon,
  Insights as InsightsIcon,
  Dashboard as DashboardIcon,
  DataThresholding as DataThresholdingIcon,
  Dataset as DatasetIcon,
  Speed as SpeedIcon,
  RocketLaunch as RocketLaunchIcon,
  AutoAwesome as AutoAwesomeIcon,
  Workspaces as WorkspacesIcon,
  ViewModule as ViewModuleIcon,
  ViewList as ViewListIcon,
  ViewQuilt as ViewQuiltIcon,
  TableChart as TableChartIcon,
  PieChart as PieChartIcon,
  BubbleChart as BubbleChartIcon,
  ScatterPlot as ScatterPlotIcon,
  Radar as RadarIcon,
  DonutSmall as DonutSmallIcon,
  DonutLarge as DonutLargeIcon,
  LegendToggle as LegendToggleIcon,
  ViewCompact as ViewCompactIcon,
  ViewStream as ViewStreamIcon,
  ViewWeek as ViewWeekIcon,
  ViewDay as ViewDayIcon,
  ViewAgenda as ViewAgendaIcon,
  ViewColumn as ViewColumnIcon,
  ViewSidebar as ViewSidebarIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  FilterAlt as FilterAltIcon,
  FilterAltOff as FilterAltOffIcon,
  ClearAll as ClearAllIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  CompareArrows as CompareArrowsIcon,
  History as HistoryIcon,
  Update as UpdateIcon,
  PendingActions as PendingActionsIcon,
  Schedule as ScheduleIcon,
  Event as EventIcon,
  EventAvailable as EventAvailableIcon,
  EventBusy as EventBusyIcon,
  EventNote as EventNoteIcon,
  EventRepeat as EventRepeatIcon,
  AccessTime as AccessTimeIcon,
  ScheduleSend as ScheduleSendIcon,
  Timer as TimerIcon,
  HourglassEmpty as HourglassEmptyIcon,
  HourglassFull as HourglassFullIcon,
  BatteryFull as BatteryFullIcon,
  BatteryChargingFull as BatteryChargingFullIcon,
  BatteryAlert as BatteryAlertIcon,
  BatteryUnknown as BatteryUnknownIcon,
  SdStorage as SdStorageIcon,
  SimCard as SimCardIcon,
  SdCard as SdCardIcon,
  Storage as StorageIcon,
  Memory as MemoryIcon,
  DeveloperBoard as DeveloperBoardIcon,
  Terminal as TerminalIcon,
  Api as ApiIcon,
  Webhook as WebhookIcon,
  Hub as HubIcon,
  Router as RouterIcon,
  Lan as LanIcon,
  SsidChart as SsidChartIcon,
  NetworkCheck as NetworkCheckIcon,
  Cloud as CloudIcon,
  CloudDone as CloudDoneIcon,
  CloudSync as CloudSyncIcon,
  CloudOff as CloudOffIcon,
  CloudQueue as CloudQueueIcon,
  CloudCircle as CloudCircleIcon,
  CloudUpload as CloudUploadIcon,
  CloudDownload as CloudDownloadIcon,
  Backup as BackupIcon,
  SaveAlt as SaveAltIcon,
  FileCopy as FileCopyIcon,
  PictureAsPdf as PictureAsPdfIcon,
  Image as ImageIcon,
  VideoFile as VideoFileIcon,
  AudioFile as AudioFileIcon,
  Folder as FolderIcon,
  FolderOpen as FolderOpenIcon,
  FolderShared as FolderSharedIcon,
  FolderSpecial as FolderSpecialIcon,
  CreateNewFolder as CreateNewFolderIcon,
  DriveFileMove as DriveFileMoveIcon,
  DriveFileRenameOutline as DriveFileRenameOutlineIcon,
  DriveFolderUpload as DriveFolderUploadIcon,
  Description as DescriptionIcon,
  DescriptionOutlined as DescriptionOutlinedIcon,
  InsertDriveFile as InsertDriveFileIcon,
  Note as NoteIcon,
  NoteAdd as NoteAddIcon,
  NoteAlt as NoteAltIcon,
  Notes as NotesIcon,
  TextSnippet as TextSnippetIcon,
  Article as ArticleIcon,
  Drafts as DraftsIcon,
  Inbox as InboxIcon,
  Send as SendIcon,
  Mail as MailIcon,
  MailOutline as MailOutlineIcon,
  Markunread as MarkunreadIcon,
  MarkunreadMailbox as MarkunreadMailboxIcon,
  AllInbox as AllInboxIcon,
  Archive as ArchiveIcon,
  Unarchive as UnarchiveIcon,
  Delete as DeleteOutlinedIcon,
  DeleteForever as DeleteForeverIcon,
  DeleteSweep as DeleteSweepIcon,
  DeleteOutline as DeleteOutlineIcon,
  RestoreFromTrash as RestoreFromTrashIcon,
  Restore as RestoreIcon,
  RestorePage as RestorePageIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ScatterChart,
  Scatter,
  ZAxis,
} from 'recharts';

// Animation components
const FadeIn = ({ children, delay = 0 }) => (
  <Grow in={true} style={{ transformOrigin: '0 0 0' }} timeout={800}>
    <div style={{ transitionDelay: `${delay}ms` }}>{children}</div>
  </Grow>
);

// Staggered animation container
const StaggerContainer = ({ children, stagger = 100 }) => (
  <Box>
    {React.Children.map(children, (child, index) =>
      React.cloneElement(child, { delay: index * stagger })
    )}
  </Box>
);

// Custom Pagination Actions Component
const TablePaginationActions = ({ count, page, rowsPerPage, onPageChange }) => {
  const theme = useTheme();

  const handleFirstPageButtonClick = () => {
    onPageChange(0);
  };

  const handleBackButtonClick = () => {
    onPageChange(page - 1);
  };

  const handleNextButtonClick = () => {
    onPageChange(page + 1);
  };

  const handleLastPageButtonClick = () => {
    onPageChange(Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
        size="small"
        sx={{
          bgcolor: alpha('#3b82f6', 0.1),
          '&:hover': { bgcolor: alpha('#3b82f6', 0.2) }
        }}
      >
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
        size="small"
        sx={{
          bgcolor: alpha('#3b82f6', 0.1),
          '&:hover': { bgcolor: alpha('#3b82f6', 0.2) }
        }}
      >
        {theme.direction === 'rtl' ? <KeyboardArrowRightIcon /> : <KeyboardArrowLeftIcon />}
      </IconButton>
      <Typography variant="caption" fontWeight={600} sx={{ px: 2 }}>
        Page {page + 1} of {Math.ceil(count / rowsPerPage)}
      </Typography>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
        size="small"
        sx={{
          bgcolor: alpha('#3b82f6', 0.1),
          '&:hover': { bgcolor: alpha('#3b82f6', 0.2) }
        }}
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeftIcon /> : <KeyboardArrowRightIcon />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
        size="small"
        sx={{
          bgcolor: alpha('#3b82f6', 0.1),
          '&:hover': { bgcolor: alpha('#3b82f6', 0.2) }
        }}
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
};

// Modern Card Component with glass effect
const ModernCard = ({ children, sx, hover = true, gradient = false, ...props }) => (
  <Card
    sx={{
      borderRadius: 3,
      background: gradient 
        ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.9) 100%)'
        : 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(20px)',
      border: '1px solid',
      borderColor: 'rgba(255, 255, 255, 0.3)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      overflow: 'hidden',
      position: 'relative',
      '&::before': gradient ? {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
        zIndex: 1,
      } : {},
      '&:hover': hover ? {
        transform: 'translateY(-6px)',
        boxShadow: '0 16px 48px rgba(59, 130, 246, 0.15)',
        borderColor: 'rgba(59, 130, 246, 0.3)',
      } : {},
      ...sx,
    }}
    {...props}
  >
    {children}
  </Card>
);

// Gradient Badge Component
const GradientBadge = ({ children, color = 'primary', sx, icon: Icon }) => (
  <Box
    sx={{
      background: `linear-gradient(135deg, ${alpha('#3b82f6', 0.9)} 0%, ${alpha('#7c3aed', 0.9)} 100%)`,
      color: 'white',
      padding: '6px 16px',
      borderRadius: '20px',
      fontSize: '0.875rem',
      fontWeight: 700,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 0.5,
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      ...sx,
    }}
  >
    {Icon && <Icon sx={{ fontSize: 16 }} />}
    {children}
  </Box>
);

// Risk Score Component
const RiskScoreIndicator = ({ score, size = 'medium' }) => {
  const color = (() => {
    if (score >= 85) return '#ef4444';
    if (score >= 70) return '#f59e0b';
    if (score >= 50) return '#3b82f6';
    return '#10b981';
  })();
  
  const sizeMap = {
    small: { diameter: 32, fontSize: '0.75rem' },
    medium: { diameter: 40, fontSize: '0.875rem' },
    large: { diameter: 56, fontSize: '1rem' },
  };
  
  const { diameter, fontSize } = sizeMap[size];

  return (
    <Tooltip title={`Risk Score: ${score}/100`}>
      <Box
        sx={{
          position: 'relative',
          width: diameter,
          height: diameter,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          bgcolor: alpha(color, 0.1),
          color: color,
          fontWeight: 800,
          fontSize: fontSize,
          transition: 'all 0.3s ease',
          border: `2px solid ${alpha(color, 0.2)}`,
          '&:hover': {
            transform: 'scale(1.1)',
            boxShadow: `0 0 0 6px ${alpha(color, 0.15)}`,
          },
        }}
      >
        {score}
      </Box>
    </Tooltip>
  );
};

// Initialize transactions data in localStorage
const initializeTransactionsData = () => {
  const savedData = localStorage.getItem('aiPaymentTransactions');
  const oneHourAgo = Date.now() - 3600000;
  const lastUpdated = localStorage.getItem('transactionsLastUpdated');

  if (savedData && lastUpdated && parseInt(lastUpdated) > oneHourAgo) {
    return JSON.parse(savedData);
  }

  // Generate comprehensive mock transactions data
  const vendors = [
    'Amazon Web Services', 'Microsoft Azure', 'Google Cloud Platform', 
    'Salesforce', 'Adobe Creative Cloud', 'Zoom Enterprise', 'Slack Pro',
    'Atlassian Cloud', 'Twilio API', 'Stripe Payments', 'Shopify Plus',
    'HubSpot Enterprise', 'Workday', 'ServiceNow', 'Oracle Cloud',
    'IBM Cloud', 'DigitalOcean', 'GitHub Enterprise', 'Dropbox Business',
    'Notion Business'
  ];

  const categories = [
    'Cloud Computing', 'Software Licenses', 'Marketing Services', 
    'Consulting Fees', 'Hardware Purchase', 'API Services', 
    'Subscription Services', 'Professional Services', 'Maintenance',
    'Training & Development'
  ];

  const locations = ['US-East', 'US-West', 'EU-Central', 'Asia-Pacific', 'South America'];
  const devices = ['Desktop Web', 'Mobile App', 'API Integration', 'Batch Processing'];
  const paymentMethods = ['Credit Card', 'Bank Transfer', 'PayPal', 'Corporate Card', 'Wire Transfer'];

  const generateRiskAnalysis = () => {
    const riskScore = Math.floor(Math.random() * 100);
    const anomalyScore = Math.floor(Math.random() * 100);
    const duplicateProbability = Math.floor(Math.random() * 40);
    
    let riskLevel, color;
    if (riskScore >= 85) {
      riskLevel = 'Critical';
      color = '#ef4444';
    } else if (riskScore >= 70) {
      riskLevel = 'High';
      color = '#f59e0b';
    } else if (riskScore >= 50) {
      riskLevel = 'Medium';
      color = '#3b82f6';
    } else {
      riskLevel = 'Low';
      color = '#10b981';
    }

    const fraudIndicators = [];
    if (riskScore > 70) fraudIndicators.push('Unusual Amount');
    if (anomalyScore > 75) fraudIndicators.push('Pattern Anomaly');
    if (duplicateProbability > 30) fraudIndicators.push('Possible Duplicate');
    if (Math.random() > 0.7) fraudIndicators.push('New Vendor');
    if (Math.random() > 0.8) fraudIndicators.push('Location Mismatch');

    return {
      riskScore,
      riskLevel,
      color,
      anomalyScore,
      duplicateProbability,
      fraudIndicators,
      aiConfidence: Math.floor(Math.random() * 20) + 80,
      lastAnalyzed: new Date(Date.now() - Math.random() * 86400000).toISOString(),
    };
  };

  const transactions = Array.from({ length: 150 }, (_, i) => {
    const amount = parseFloat((Math.random() * 25000 + 500).toFixed(2));
    const date = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
    const riskAnalysis = generateRiskAnalysis();
    const vendor = vendors[Math.floor(Math.random() * vendors.length)];
    
    // Create more realistic distribution for status
    let status;
    if (riskAnalysis.riskScore >= 85) {
      status = Math.random() > 0.3 ? 'Flagged' : 'Under Review';
    } else if (riskAnalysis.riskScore >= 70) {
      status = Math.random() > 0.5 ? 'Under Review' : 'Completed';
    } else {
      status = 'Completed';
    }

    return {
      id: `TXN-${10000 + i}`,
      invoiceId: `INV-${20000 + i}`,
      vendor,
      amount,
      date: date.toISOString(),
      status,
      category: categories[Math.floor(Math.random() * categories.length)],
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      device: devices[Math.floor(Math.random() * devices.length)],
      description: `Payment for ${vendor.toLowerCase()} services`,
      user: ['John Smith', 'Emma Wilson', 'Michael Chen', 'Sarah Johnson'][Math.floor(Math.random() * 4)],
      department: ['Engineering', 'Marketing', 'Finance', 'Operations'][Math.floor(Math.random() * 4)],
      ...riskAnalysis,
    };
  });

  // Generate analytics data for the Analytics tab
  const generateAnalyticsData = () => {
    return {
      dailyStats: Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (29 - i));
        return {
          date: date.toISOString().split('T')[0],
          transactions: Math.floor(Math.random() * 30) + 20,
          fraudAlerts: Math.floor(Math.random() * 8) + 2,
          avgRiskScore: Math.floor(Math.random() * 30) + 50,
          totalAmount: Math.floor(Math.random() * 500000) + 100000,
        };
      }),
      vendorRiskStats: Array.from({ length: 10 }, (_, i) => ({
        vendor: vendors[i],
        transactionCount: Math.floor(Math.random() * 20) + 5,
        avgRiskScore: Math.floor(Math.random() * 40) + 40,
        flaggedCount: Math.floor(Math.random() * 5),
      })),
      riskDistribution: [
        { level: 'Low', count: transactions.filter(t => t.riskScore < 50).length, color: '#10b981' },
        { level: 'Medium', count: transactions.filter(t => t.riskScore >= 50 && t.riskScore < 70).length, color: '#3b82f6' },
        { level: 'High', count: transactions.filter(t => t.riskScore >= 70 && t.riskScore < 85).length, color: '#f59e0b' },
        { level: 'Critical', count: transactions.filter(t => t.riskScore >= 85).length, color: '#ef4444' },
      ],
    };
  };

  // Calculate summary statistics
  const summary = {
    totalTransactions: transactions.length,
    totalAmount: transactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2),
    flaggedCount: transactions.filter(t => t.status === 'Flagged').length,
    underReviewCount: transactions.filter(t => t.status === 'Under Review').length,
    highRiskCount: transactions.filter(t => t.riskScore >= 70).length,
    avgRiskScore: (transactions.reduce((sum, t) => sum + t.riskScore, 0) / transactions.length).toFixed(1),
  };

  const data = {
    transactions,
    analytics: generateAnalyticsData(),
    summary,
    filters: {
      riskLevels: ['Low', 'Medium', 'High', 'Critical'],
      statuses: ['Completed', 'Under Review', 'Flagged'],
      dateRange: '30d',
    },
    lastUpdated: new Date().toISOString(),
  };

  localStorage.setItem('aiPaymentTransactions', JSON.stringify(data));
  localStorage.setItem('transactionsLastUpdated', Date.now().toString());
  
  return data;
};

// Helper functions
const getRiskColor = (score) => {
  if (score >= 85) return '#ef4444';
  if (score >= 70) return '#f59e0b';
  if (score >= 50) return '#3b82f6';
  return '#10b981';
};

const getStatusColor = (status) => {
  switch (status) {
    case 'Completed': return '#10b981';
    case 'Under Review': return '#f59e0b';
    case 'Flagged': return '#ef4444';
    default: return '#64748b';
  }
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
    year: 'numeric',
  });
};

// Metric Card Component with enhanced design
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
    <ModernCard>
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
    </ModernCard>
  </FadeIn>
);

// AI Analysis Detail Component with enhanced design
const AIAnalysisDetail = ({ transaction, open, onClose }) => {
  if (!transaction) return null;

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
        }
      }}
    >
      <DialogTitle sx={{ p: 4, borderBottom: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(139, 92, 246, 0.3)',
            }}>
              <PsychologyIcon sx={{ fontSize: 24, color: 'white' }} />
            </Box>
            <Typography variant="h4" fontWeight="800">
              AI Risk Analysis Details
            </Typography>
          </Box>
          <IconButton 
            onClick={onClose} 
            size="large"
            sx={{
              bgcolor: 'rgba(0, 0, 0, 0.04)',
              '&:hover': {
                bgcolor: 'rgba(0, 0, 0, 0.08)',
              }
            }}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 4 }}>
        <Stack spacing={4}>
          {/* Transaction Overview */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Transaction Overview
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={6} md={3}>
                  <Typography variant="caption" color="text.secondary">Transaction ID</Typography>
                  <Typography variant="body1" fontWeight="700">{transaction.id}</Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="caption" color="text.secondary">Amount</Typography>
                  <Typography variant="h5" fontWeight="800" color="primary">
                    {formatCurrency(transaction.amount)}
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="caption" color="text.secondary">Vendor</Typography>
                  <Typography variant="body1" fontWeight="600">{transaction.vendor}</Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="caption" color="text.secondary">Date</Typography>
                  <Typography variant="body1">{formatDate(transaction.date)}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </ModernCard>

          {/* Risk Score Breakdown */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Risk Score Breakdown
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4, mb: 3 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <RiskScoreIndicator score={transaction.riskScore} size="large" />
                  <Typography variant="caption" fontWeight="700" sx={{ mt: 2 }}>
                    {transaction.riskLevel} Risk
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2" fontWeight="600">AI Confidence</Typography>
                    <Typography variant="h6" fontWeight="800">{transaction.aiConfidence}%</Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={transaction.aiConfidence} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 4,
                      bgcolor: alpha('#3b82f6', 0.1),
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%)',
                        borderRadius: 4,
                      }
                    }}
                  />
                </Box>
              </Box>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" gutterBottom>Anomaly Score</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                      <Box sx={{ flex: 1, height: 8, bgcolor: 'rgba(0, 0, 0, 0.04)', borderRadius: 4, overflow: 'hidden' }}>
                        <Box sx={{ 
                          width: `${transaction.anomalyScore}%`, 
                          height: '100%', 
                          bgcolor: transaction.anomalyScore > 75 ? '#ef4444' : '#3b82f6',
                          borderRadius: 4,
                        }} />
                      </Box>
                      <Typography variant="body2" fontWeight="700">{transaction.anomalyScore}%</Typography>
                    </Box>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" gutterBottom>Duplicate Probability</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                      <Box sx={{ flex: 1, height: 8, bgcolor: 'rgba(0, 0, 0, 0.04)', borderRadius: 4, overflow: 'hidden' }}>
                        <Box sx={{ 
                          width: `${transaction.duplicateProbability}%`, 
                          height: '100%', 
                          bgcolor: transaction.duplicateProbability > 30 ? '#f59e0b' : '#10b981',
                          borderRadius: 4,
                        }} />
                      </Box>
                      <Typography variant="body2" fontWeight="700">{transaction.duplicateProbability}%</Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </ModernCard>

          {/* Fraud Indicators */}
          {transaction.fraudIndicators.length > 0 && (
            <ModernCard hover={false}>
              <CardContent>
                <Typography variant="h6" fontWeight="700" gutterBottom>
                  Fraud Indicators Detected
                </Typography>
                <Stack spacing={2}>
                  {transaction.fraudIndicators.map((indicator, index) => (
                    <Box key={index} sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 3, 
                      p: 2,
                      bgcolor: alpha('#f59e0b', 0.05),
                      borderRadius: 2,
                      border: `1px solid ${alpha('#f59e0b', 0.1)}`,
                    }}>
                      <WarningIcon sx={{ color: '#f59e0b' }} />
                      <Typography variant="body1" fontWeight="600">{indicator}</Typography>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </ModernCard>
          )}

          {/* Contextual Information */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Transaction Context
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={6} md={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOnIcon fontSize="small" color="action" />
                    <Typography variant="body2">{transaction.location}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DeviceUnknownIcon fontSize="small" color="action" />
                    <Typography variant="body2">{transaction.device}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <BusinessIcon fontSize="small" color="action" />
                    <Typography variant="body2">{transaction.department}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CalendarTodayIcon fontSize="small" color="action" />
                    <Typography variant="body2">
                      Last Analyzed: {formatDate(transaction.lastAnalyzed)}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </ModernCard>

          {/* AI Insights */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                AI Insights
              </Typography>
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.8 }}>
                Based on historical patterns and vendor behavior, this transaction shows {transaction.riskScore >= 70 ? 'elevated' : 'normal'} risk characteristics. 
                {transaction.anomalyScore > 75 && ' Anomaly detection models identified unusual patterns.'}
                {transaction.duplicateProbability > 30 && ' Potential duplicate payment detected.'}
              </Typography>
              <Alert 
                severity={transaction.riskScore >= 85 ? 'error' : transaction.riskScore >= 70 ? 'warning' : 'info'}
                sx={{ borderRadius: 2 }}
              >
                <AlertTitle sx={{ fontWeight: 700 }}>
                  Recommendation: {transaction.riskScore >= 85 ? 'Immediate review recommended' : 
                                  transaction.riskScore >= 70 ? 'Review within 24 hours' : 
                                  'No immediate action required'}
                </AlertTitle>
              </Alert>
            </CardContent>
          </ModernCard>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 4, borderTop: 1, borderColor: 'divider' }}>
        <Button 
          onClick={onClose}
          sx={{ 
            px: 4, 
            py: 1.5, 
            borderRadius: 3,
            fontWeight: 700,
          }}
        >
          Close
        </Button>
        <Button
          variant="contained"
          color="primary"
          sx={{ 
            px: 4, 
            py: 1.5, 
            borderRadius: 3,
            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            fontWeight: 700,
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 12px 32px rgba(59, 130, 246, 0.4)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          Take Action
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// Analytics Components with enhanced design
const AnalyticsChart = ({ data, title }) => (
  <ModernCard gradient>
    <CardContent sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <BarChartIcon /> {title}
      </Typography>
      <Box sx={{ height: 300, mt: 2 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.slice(-14)}>
            <defs>
              <linearGradient id="colorTransactions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorFraud" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="date" 
              tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              stroke="#64748b"
            />
            <YAxis stroke="#64748b" />
            <RechartsTooltip 
              contentStyle={{ 
                borderRadius: 8, 
                border: 'none', 
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
              }}
              formatter={(value) => [value, '']}
            />
            <Area 
              type="monotone" 
              dataKey="transactions" 
              name="Transactions" 
              stroke="#3b82f6" 
              fill="url(#colorTransactions)"
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="fraudAlerts" 
              name="Fraud Alerts" 
              stroke="#ef4444" 
              fill="url(#colorFraud)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </CardContent>
  </ModernCard>
);

const RiskDistributionChart = ({ data }) => (
  <ModernCard gradient>
    <CardContent sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <PieChartIcon /> Risk Distribution
      </Typography>
      <Box sx={{ height: 300, mt: 2 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <defs>
              {data.map((entry, index) => (
                <linearGradient key={`gradient-${index}`} id={`gradient-${index}`}>
                  <stop offset="0%" stopColor={entry.color} stopOpacity={0.9} />
                  <stop offset="100%" stopColor={entry.color} stopOpacity={0.6} />
                </linearGradient>
              ))}
            </defs>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="count"
              label={(entry) => `${entry.level}: ${entry.count}`}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={`url(#gradient-${index})`}
                  strokeWidth={2}
                  stroke="rgba(255, 255, 255, 0.8)"
                />
              ))}
            </Pie>
            <RechartsTooltip 
              contentStyle={{ 
                borderRadius: 8, 
                border: 'none', 
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
              }}
              formatter={(value) => [`${value} transactions`, 'Count']}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value) => (
                <span style={{ 
                  fontWeight: 700, 
                  fontSize: '0.875rem',
                  color: '#374151',
                }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </Box>
    </CardContent>
  </ModernCard>
);

const VendorRiskTable = ({ data }) => (
  <ModernCard gradient>
    <CardContent sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <BusinessIcon /> Vendor Risk Analysis
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
              <TableCell sx={{ fontWeight: 800 }}>Vendor</TableCell>
              <TableCell align="right" sx={{ fontWeight: 800 }}>Transactions</TableCell>
              <TableCell align="right" sx={{ fontWeight: 800 }}>Avg Risk Score</TableCell>
              <TableCell align="right" sx={{ fontWeight: 800 }}>Flagged</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => (
              <TableRow 
                key={index}
                hover
                sx={{ 
                  '&:hover': { 
                    backgroundColor: 'rgba(0, 0, 0, 0.02)',
                  }
                }}
              >
                <TableCell>
                  <Typography variant="body1" fontWeight="600">{row.vendor}</Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography variant="body1" fontWeight="700">{row.transactionCount}</Typography>
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 2 }}>
                    <Typography variant="body1" fontWeight="700">{row.avgRiskScore}</Typography>
                    <RiskScoreIndicator score={row.avgRiskScore} size="small" />
                  </Box>
                </TableCell>
                <TableCell align="right">
                  <Chip
                    label={row.flaggedCount}
                    size="medium"
                    color="error"
                    sx={{ fontWeight: 700 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </CardContent>
  </ModernCard>
);

// Transaction Row Component
const TransactionRow = ({ 
  transaction, 
  isSelected, 
  onSelect, 
  onActionMenuOpen, 
  onViewAnalysis,
  sortConfig 
}) => {
  const isMobile = useMediaQuery(theme => theme.breakpoints.down('sm'));

  if (isMobile) {
    return (
      <ModernCard sx={{ mb: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body1" fontWeight="700" gutterBottom>
                {transaction.vendor}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block">
                {transaction.id} • {transaction.invoiceId}
              </Typography>
            </Box>
            <RiskScoreIndicator score={transaction.riskScore} size="small" />
          </Box>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" fontWeight="800" color="primary">
              {formatCurrency(transaction.amount)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {transaction.paymentMethod}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Chip
              label={transaction.status}
              size="small"
              sx={{
                bgcolor: alpha(getStatusColor(transaction.status), 0.1),
                color: getStatusColor(transaction.status),
                fontWeight: 700,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {formatDate(transaction.date)}
            </Typography>
          </Box>
          
          {transaction.fraudIndicators.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                Fraud Indicators:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {transaction.fraudIndicators.slice(0, 2).map((indicator, index) => (
                  <Chip
                    key={index}
                    size="small"
                    label={indicator}
                    sx={{ 
                      bgcolor: alpha('#f59e0b', 0.1), 
                      color: '#f59e0b',
                      fontSize: '0.7rem',
                    }}
                  />
                ))}
              </Box>
            </Box>
          )}
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<VisibilityIcon />}
              onClick={() => onViewAnalysis(transaction)}
              sx={{ flex: 1 }}
            >
              View Analysis
            </Button>
            <IconButton 
              size="small"
              onClick={(e) => onActionMenuOpen(e, transaction)}
            >
              <MoreVertIcon />
            </IconButton>
          </Box>
        </CardContent>
      </ModernCard>
    );
  }

  return (
    <TableRow 
      hover
      selected={isSelected}
      sx={{ 
        '&:hover': { 
          backgroundColor: alpha(getRiskColor(transaction.riskScore), 0.02),
        },
        '&.Mui-selected': {
          backgroundColor: alpha(getRiskColor(transaction.riskScore), 0.04),
        }
      }}
    >
      <TableCell padding="checkbox">
        <Checkbox
          checked={isSelected}
          onChange={() => onSelect(transaction.id)}
          color="primary"
        />
      </TableCell>
      <TableCell>
        <Box>
          <Typography variant="body1" fontWeight="700">
            {transaction.id}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {transaction.invoiceId}
          </Typography>
        </Box>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar 
            sx={{ 
              width: 40, 
              height: 40, 
              bgcolor: alpha('#3b82f6', 0.1),
              color: '#3b82f6',
              fontWeight: 700,
            }}
          >
            {transaction.vendor.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="body1" fontWeight="600">
              {transaction.vendor}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {transaction.category}
            </Typography>
          </Box>
        </Box>
      </TableCell>
      <TableCell align="right">
        <Typography variant="h6" fontWeight="800" color="primary">
          {formatCurrency(transaction.amount)}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {transaction.paymentMethod}
        </Typography>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <RiskScoreIndicator score={transaction.riskScore} />
          <Box>
            <Chip
              size="small"
              label={transaction.riskLevel}
              sx={{
                bgcolor: alpha(getRiskColor(transaction.riskScore), 0.1),
                color: getRiskColor(transaction.riskScore),
                fontWeight: 700,
              }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
              {transaction.aiConfidence}% confidence
            </Typography>
          </Box>
        </Box>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, maxWidth: 200 }}>
          {transaction.fraudIndicators.slice(0, 2).map((indicator, index) => (
            <Chip
              key={index}
              size="small"
              label={indicator}
              sx={{ 
                bgcolor: alpha('#f59e0b', 0.1), 
                color: '#f59e0b',
                fontSize: '0.75rem',
                fontWeight: 600,
              }}
            />
          ))}
          {transaction.fraudIndicators.length > 2 && (
            <Tooltip title={transaction.fraudIndicators.slice(2).join(', ')}>
              <Chip
                size="small"
                label={`+${transaction.fraudIndicators.length - 2}`}
                sx={{ 
                  bgcolor: 'rgba(0, 0, 0, 0.04)', 
                  color: 'text.secondary',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}
              />
            </Tooltip>
          )}
        </Box>
      </TableCell>
      <TableCell>
        <Chip
          label={transaction.status}
          size="medium"
          sx={{
            bgcolor: alpha(getStatusColor(transaction.status), 0.1),
            color: getStatusColor(transaction.status),
            fontWeight: 700,
          }}
        />
      </TableCell>
      <TableCell>
        <Typography variant="body1" fontWeight="600">
          {formatDate(transaction.date)}
        </Typography>
      </TableCell>
      <TableCell align="center">
        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
          <IconButton 
            size="small"
            onClick={() => onViewAnalysis(transaction)}
            sx={{
              bgcolor: alpha('#3b82f6', 0.1),
              '&:hover': { bgcolor: alpha('#3b82f6', 0.2) }
            }}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
          <IconButton 
            size="small"
            onClick={(e) => onActionMenuOpen(e, transaction)}
            sx={{
              bgcolor: 'rgba(0, 0, 0, 0.04)',
              '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.08)' }
            }}
          >
            <MoreVertIcon fontSize="small" />
          </IconButton>
        </Box>
      </TableCell>
    </TableRow>
  );
};

// Main Transactions Component
const Transactions = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [transactionsData, setTransactionsData] = useState({
    transactions: [],
    analytics: {},
    summary: {},
    filters: {}
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRiskLevels, setSelectedRiskLevels] = useState([]);
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [analysisDialogOpen, setAnalysisDialogOpen] = useState(false);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [selectedTab, setSelectedTab] = useState(0);
  
  // Table state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [selectedRows, setSelectedRows] = useState([]);
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [selectedActionTransaction, setSelectedActionTransaction] = useState(null);

  useEffect(() => {
    loadTransactionsData();
  }, []);

  const loadTransactionsData = () => {
    setIsLoading(true);
    setTimeout(() => {
      const data = initializeTransactionsData();
      setTransactionsData(data);
      setIsLoading(false);
    }, 800);
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

  const handleRiskLevelFilter = (level) => {
    const newSelection = selectedRiskLevels.includes(level)
      ? selectedRiskLevels.filter(l => l !== level)
      : [...selectedRiskLevels, level];
    setSelectedRiskLevels(newSelection);
    setPage(0);
  };

  const handleStatusFilter = (status) => {
    const newSelection = selectedStatuses.includes(status)
      ? selectedStatuses.filter(s => s !== status)
      : [...selectedStatuses, status];
    setSelectedStatuses(newSelection);
    setPage(0);
  };

  const handleFilterMenuOpen = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterMenuClose = () => {
    setFilterAnchorEl(null);
  };

  const handleViewAnalysis = (transaction) => {
    setSelectedTransaction(transaction);
    setAnalysisDialogOpen(true);
  };

  const handleActionMenuOpen = (event, transaction) => {
    event.stopPropagation();
    setSelectedActionTransaction(transaction);
    setActionMenuAnchor(event.currentTarget);
  };

  const handleActionMenuClose = () => {
    setActionMenuAnchor(null);
    setSelectedActionTransaction(null);
  };

  const handleAction = (action) => {
    console.log(`${action} transaction ${selectedActionTransaction?.id}`);
    handleActionMenuClose();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedRiskLevels([]);
    setSelectedStatuses([]);
    setSortConfig({ key: 'date', direction: 'desc' });
    setPage(0);
    setSelectedRows([]);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSelectAllRows = (event) => {
    if (event.target.checked) {
      const newSelected = filteredTransactions.map((n) => n.id);
      setSelectedRows(newSelected);
      return;
    }
    setSelectedRows([]);
  };

  const handleSelectRow = (id) => {
    const selectedIndex = selectedRows.indexOf(id);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selectedRows, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selectedRows.slice(1));
    } else if (selectedIndex === selectedRows.length - 1) {
      newSelected = newSelected.concat(selectedRows.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selectedRows.slice(0, selectedIndex),
        selectedRows.slice(selectedIndex + 1),
      );
    }

    setSelectedRows(newSelected);
  };

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
    setPage(0);
    setSelectedRows([]);
  };

  if (isLoading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '60vh',
        bgcolor: 'background.default',
      }}>
        <Box sx={{ position: 'relative', mb: 4 }}>
          <CircularProgress 
            size={80} 
            thickness={4} 
            sx={{ 
              color: 'primary.main',
              animation: 'spin 1.5s linear infinite',
            }} 
          />
          <RocketLaunchIcon 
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
        <Typography variant="h4" fontWeight="800" gutterBottom>
          Loading Transactions
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Initializing AI-powered risk analysis...
        </Typography>
      </Box>
    );
  }

  const { transactions = [], analytics = {}, summary = {}, filters = {} } = transactionsData;

  // Filter transactions based on selected tab
  let filteredTransactions = transactions || [];
  let tabTitle = "All Transactions";
  
  switch (selectedTab) {
    case 1:
      filteredTransactions = transactions.filter(t => t.riskScore >= 70);
      tabTitle = "High Risk Transactions";
      break;
    case 2:
      filteredTransactions = transactions.filter(t => t.status === 'Flagged' || t.status === 'Under Review');
      tabTitle = "Flagged & Under Review";
      break;
    case 3: // Analytics tab
      tabTitle = "Analytics Dashboard";
      break;
    default: // All Transactions tab
      filteredTransactions = transactions;
      tabTitle = "All Transactions";
  }

  // Apply additional filters (search, risk levels, statuses) for non-analytics tabs
  if (selectedTab !== 3) {
    filteredTransactions = filteredTransactions.filter(transaction => {
      const matchesSearch = 
        transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.invoiceId.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRiskLevel = selectedRiskLevels.length === 0 || 
        selectedRiskLevels.includes(transaction.riskLevel);

      const matchesStatus = selectedStatuses.length === 0 || 
        selectedStatuses.includes(transaction.status);

      return matchesSearch && matchesRiskLevel && matchesStatus;
    });
  }

  // Sort transactions (only for table views)
  if (selectedTab !== 3 && sortConfig.key) {
    filteredTransactions.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  // Pagination for table views
  const paginatedTransactions = selectedTab !== 3 ? filteredTransactions.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  ) : [];

  // Render different content based on selected tab
  const renderTabContent = () => {
    switch (selectedTab) {
      case 3: // Analytics tab
        return (
          <StaggerContainer stagger={100}>
            <Stack spacing={4}>
              {/* Analytics Dashboard Header */}
              <ModernCard gradient>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                    <Box>
                      <Typography variant="h3" fontWeight="800" gutterBottom>
                        AI Payment Analytics Dashboard
                      </Typography>
                      <Typography variant="h6" color="text.secondary">
                        Comprehensive insights into transaction patterns, risk distribution, and vendor performance
                      </Typography>
                    </Box>
                    <Box sx={{
                      width: 64,
                      height: 64,
                      borderRadius: 3,
                      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
                    }}>
                      <InsightsIcon sx={{ fontSize: 32, color: 'white' }} />
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <GradientBadge icon={TimelineIcon}>
                      30-Day Trend Analysis
                    </GradientBadge>
                    <GradientBadge icon={AnalyticsIcon}>
                      Real-time Risk Monitoring
                    </GradientBadge>
                    <GradientBadge icon={ShowChartIcon}>
                      Predictive Analytics
                    </GradientBadge>
                  </Box>
                </CardContent>
              </ModernCard>

              {/* Charts Grid */}
              <Grid container spacing={4}>
                <Grid item xs={12} lg={8}>
                  <AnalyticsChart 
                    data={analytics.dailyStats} 
                    title="Daily Transaction Trends"
                  />
                </Grid>
                <Grid item xs={12} lg={4}>
                  <RiskDistributionChart 
                    data={analytics.riskDistribution}
                  />
                </Grid>
              </Grid>

              {/* Vendor Risk Table */}
              <VendorRiskTable data={analytics.vendorRiskStats} />

              {/* Key Metrics */}
              <ModernCard gradient>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                    <AssessmentIcon /> Key Performance Indicators
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={6} md={3}>
                      <ModernCard hover={false}>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Typography variant="h3" fontWeight="800" color="#3b82f6">
                            2:00 - 4:00 PM
                          </Typography>
                          <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            Peak Risk Hours
                          </Typography>
                        </CardContent>
                      </ModernCard>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <ModernCard hover={false}>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Typography variant="h3" fontWeight="800" color="#10b981">
                            94.7%
                          </Typography>
                          <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            Avg Fraud Detection
                          </Typography>
                        </CardContent>
                      </ModernCard>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <ModernCard hover={false}>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Typography variant="h3" fontWeight="800" color="#f59e0b">
                            1.8%
                          </Typography>
                          <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            False Positive Rate
                          </Typography>
                        </CardContent>
                      </ModernCard>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <ModernCard hover={false}>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Typography variant="h3" fontWeight="800" color="#ef4444">
                            23 min
                          </Typography>
                          <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            Avg Response Time
                          </Typography>
                        </CardContent>
                      </ModernCard>
                    </Grid>
                  </Grid>
                </CardContent>
              </ModernCard>
            </Stack>
          </StaggerContainer>
        );

      default: // Table views (All, High Risk, Flagged)
        return (
          <StaggerContainer stagger={100}>
            <ModernCard sx={{ borderRadius: 3, overflow: 'hidden' }}>
              <CardContent sx={{ p: 0 }}>
                <Box sx={{ p: 4, borderBottom: 1, borderColor: 'divider', bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="h4" fontWeight="800">
                        {tabTitle}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                        {selectedTab === 1 && 'Transactions with risk score ≥ 70 requiring immediate attention'}
                        {selectedTab === 2 && 'Transactions flagged by AI or under manual review'}
                        {selectedTab === 0 && 'All payment transactions processed through the system'}
                      </Typography>
                    </Box>
                    <GradientBadge>
                      {filteredTransactions.length} transactions
                    </GradientBadge>
                  </Box>
                </Box>
                
                {isMobile ? (
                  // Mobile view
                  <Box sx={{ p: 2 }}>
                    {paginatedTransactions.map((transaction) => (
                      <TransactionRow
                        key={transaction.id}
                        transaction={transaction}
                        isSelected={selectedRows.includes(transaction.id)}
                        onSelect={handleSelectRow}
                        onActionMenuOpen={handleActionMenuOpen}
                        onViewAnalysis={handleViewAnalysis}
                        sortConfig={sortConfig}
                      />
                    ))}
                  </Box>
                ) : (
                  // Desktop table view
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                          <TableCell padding="checkbox">
                            <Checkbox
                              indeterminate={selectedRows.length > 0 && selectedRows.length < filteredTransactions.length}
                              checked={filteredTransactions.length > 0 && selectedRows.length === filteredTransactions.length}
                              onChange={handleSelectAllRows}
                              color="primary"
                            />
                          </TableCell>
                          {[
                            { key: 'id', label: 'TRANSACTION ID' },
                            { key: 'vendor', label: 'VENDOR' },
                            { key: 'amount', label: 'AMOUNT', align: 'right' },
                            { key: 'riskScore', label: 'RISK SCORE' },
                            { key: 'fraudIndicators', label: 'FRAUD INDICATORS' },
                            { key: 'status', label: 'STATUS' },
                            { key: 'date', label: 'DATE' },
                            { key: 'actions', label: 'ACTIONS', align: 'center' },
                          ].map((column) => (
                            <TableCell 
                              key={column.key}
                              sortDirection={sortConfig.key === column.key ? sortConfig.direction : false}
                              align={column.align}
                            >
                              {column.key === 'actions' ? (
                                <Typography variant="subtitle2" fontWeight="800">
                                  {column.label}
                                </Typography>
                              ) : (
                                <TableSortLabel
                                  active={sortConfig.key === column.key}
                                  direction={sortConfig.key === column.key ? sortConfig.direction : 'asc'}
                                  onClick={() => handleSort(column.key)}
                                >
                                  <Typography variant="subtitle2" fontWeight="800">
                                    {column.label}
                                  </Typography>
                                </TableSortLabel>
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {paginatedTransactions.map((transaction) => (
                          <TransactionRow
                            key={transaction.id}
                            transaction={transaction}
                            isSelected={selectedRows.includes(transaction.id)}
                            onSelect={handleSelectRow}
                            onActionMenuOpen={handleActionMenuOpen}
                            onViewAnalysis={handleViewAnalysis}
                            sortConfig={sortConfig}
                          />
                        ))}
                      </TableBody>
                      <TableFooter>
                        <TableRow>
                          <TablePagination
                            rowsPerPageOptions={[5, 10, 25, 50]}
                            colSpan={9}
                            count={filteredTransactions.length}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            onPageChange={handleChangePage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                            ActionsComponent={TablePaginationActions}
                            sx={{
                              '& .MuiTablePagination-toolbar': {
                                minHeight: 52,
                              }
                            }}
                          />
                        </TableRow>
                      </TableFooter>
                    </Table>
                  </TableContainer>
                )}
              </CardContent>
            </ModernCard>
          </StaggerContainer>
        );
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)',
      pb: 6,
    }}>
      {/* Header */}
      <FadeIn delay={100}>
        <Box sx={{ 
          p: { xs: 3, md: 4 }, 
          background: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)',
          color: 'white',
          mb: 4,
        }}>
          <Container maxWidth="xl">
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between', 
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 3,
              mb: 4 
            }}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <RocketLaunchIcon sx={{ fontSize: 40 }} />
                  <Typography variant="h3" fontWeight="800">
                    Payment Transactions
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600 }}>
                  AI-powered risk scoring and fraud detection system
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={() => console.log('Export transactions')}
                  size={isMobile ? "small" : "large"}
                  sx={{ 
                    color: 'white',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    }
                  }}
                >
                  Export
                </Button>
                <Button
                  variant="contained"
                  startIcon={<RefreshIcon />}
                  onClick={loadTransactionsData}
                  size={isMobile ? "small" : "large"}
                  sx={{ 
                    background: 'rgba(255, 255, 255, 0.9)',
                    color: 'primary.main',
                    fontWeight: 700,
                    '&:hover': {
                      background: 'white',
                    }
                  }}
                >
                  Refresh
                </Button>
              </Box>
            </Box>

            {/* Breadcrumbs */}
            <Breadcrumbs sx={{ color: 'white', '& .MuiLink-root': { color: 'rgba(255, 255, 255, 0.8)' } }}>
              <Link href="#" underline="hover" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <DashboardIcon /> Dashboard
              </Link>
              <Typography color="white" sx={{ fontWeight: 700 }}>Transactions</Typography>
            </Breadcrumbs>
          </Container>
        </Box>
      </FadeIn>

      {/* Main Content */}
      <Container maxWidth="2xl">
        {/* Summary Cards */}
        <FadeIn delay={200}>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Total Transactions"
                value={summary.totalTransactions}
                change={8.3}
                icon={<PaymentIcon sx={{ fontSize: 28, color: '#2563eb' }} />}
                color="#2563eb"
                subtitle={`${formatCurrency(summary.totalAmount)} total`}
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Flagged Transactions"
                value={summary.flaggedCount}
                change={15.2}
                icon={<WarningIcon sx={{ fontSize: 28, color: '#ef4444' }} />}
                color="#ef4444"
                subtitle={`${summary.underReviewCount} under review`}
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="High Risk"
                value={summary.highRiskCount}
                change={-2.1}
                icon={<SecurityIcon sx={{ fontSize: 28, color: '#f59e0b' }} />}
                color="#f59e0b"
                subtitle={`Avg risk: ${summary.avgRiskScore}/100`}
                trendIcon="down"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="AI Confidence"
                value={`${Math.floor(Math.random() * 20) + 80}%`}
                change={1.5}
                icon={<CheckCircleIcon sx={{ fontSize: 28, color: '#10b981' }} />}
                color="#10b981"
                subtitle="Detection accuracy"
                trendIcon="up"
              />
            </Grid>
          </Grid>
        </FadeIn>

        {/* Filter Section (hidden for Analytics tab) */}
        {selectedTab !== 3 && (
          <FadeIn delay={300}>
            <ModernCard sx={{ mb: 4 }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: { xs: 'column', md: 'row' },
                  gap: 3, 
                  alignItems: { xs: 'stretch', md: 'center' } 
                }}>
                  {/* Search */}
                  <TextField
                    placeholder="Search transactions, vendors, invoice IDs..."
                    variant="outlined"
                    size="medium"
                    value={searchTerm}
                    onChange={handleSearch}
                    sx={{ flex: 1 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon />
                        </InputAdornment>
                      ),
                      sx: { borderRadius: 3 }
                    }}
                  />

                  {/* Risk Level Filters */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {filters.riskLevels.map((level) => (
                      <Chip
                        key={level}
                        label={level}
                        size="medium"
                        variant={selectedRiskLevels.includes(level) ? 'filled' : 'outlined'}
                        color={level === 'Critical' ? 'error' : 
                               level === 'High' ? 'warning' : 
                               level === 'Medium' ? 'primary' : 'success'}
                        onClick={() => handleRiskLevelFilter(level)}
                        clickable
                        sx={{ fontWeight: 700 }}
                      />
                    ))}
                  </Box>

                  {/* Status Filters */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {filters.statuses.map((status) => (
                      <Chip
                        key={status}
                        label={status}
                        size="medium"
                        variant={selectedStatuses.includes(status) ? 'filled' : 'outlined'}
                        color={status === 'Flagged' ? 'error' : 
                               status === 'Under Review' ? 'warning' : 'success'}
                        onClick={() => handleStatusFilter(status)}
                        clickable
                        sx={{ fontWeight: 700 }}
                      />
                    ))}
                  </Box>

                  {/* Filter Button */}
                  <Tooltip title="Advanced Filters">
                    <IconButton 
                      onClick={handleFilterMenuOpen}
                      sx={{ 
                        width: 48,
                        height: 48,
                        bgcolor: alpha('#3b82f6', 0.1),
                        '&:hover': { bgcolor: alpha('#3b82f6', 0.2) }
                      }}
                    >
                      <FilterListIcon />
                    </IconButton>
                  </Tooltip>
                  <Menu
                    anchorEl={filterAnchorEl}
                    open={Boolean(filterAnchorEl)}
                    onClose={handleFilterMenuClose}
                    PaperProps={{
                      sx: {
                        borderRadius: 3,
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                        minWidth: 200,
                      }
                    }}
                  >
                    <MenuItem>
                      <Typography variant="subtitle1" fontWeight="700">Advanced Filters</Typography>
                    </MenuItem>
                    <Divider />
                    <MenuItem>
                      <ListItemText primary="Amount Range" />
                    </MenuItem>
                    <MenuItem>
                      <ListItemText primary="Date Range" />
                    </MenuItem>
                    <MenuItem>
                      <ListItemText primary="Payment Method" />
                    </MenuItem>
                  </Menu>

                  {/* Clear Filters */}
                  {(searchTerm || selectedRiskLevels.length > 0 || selectedStatuses.length > 0) && (
                    <Button 
                      size="medium" 
                      onClick={clearFilters}
                      startIcon={<ClearAllIcon />}
                      sx={{ 
                        fontWeight: 700,
                        px: 3,
                        borderRadius: 3,
                      }}
                    >
                      Clear Filters
                    </Button>
                  )}
                </Box>
              </CardContent>
            </ModernCard>
          </FadeIn>
        )}

        {/* Tabs for different views */}
        <FadeIn delay={400}>
          <Paper sx={{ mb: 4, borderRadius: 3 }}>
            <Tabs 
              value={selectedTab} 
              onChange={handleTabChange}
              variant={isMobile ? "scrollable" : "standard"}
              scrollButtons="auto"
              sx={{ 
                px: 2,
                '& .MuiTab-root': {
                  fontWeight: 700,
                  textTransform: 'none',
                  fontSize: '1rem',
                  minHeight: 56,
                  minWidth: 160,
                  '&.Mui-selected': {
                    color: 'primary.main',
                  }
                },
                '& .MuiTabs-indicator': {
                  height: 4,
                  borderRadius: '2px 2px 0 0',
                }
              }}
            >
              <Tab 
                icon={<PaymentIcon />} 
                iconPosition="start"
                label={`All (${transactions.length})`}
              />
              <Tab 
                icon={<WarningIcon />} 
                iconPosition="start"
                label={`High Risk (${transactions.filter(t => t.riskScore >= 70).length})`}
              />
              <Tab 
                icon={<FlagIcon />} 
                iconPosition="start"
                label={`Flagged (${transactions.filter(t => t.status === 'Flagged' || t.status === 'Under Review').length})`}
              />
              <Tab 
                icon={<BarChartIcon />} 
                iconPosition="start"
                label="Analytics"
              />
            </Tabs>
          </Paper>
        </FadeIn>

        {/* Main Content Area */}
        {renderTabContent()}

        {/* Action Menu */}
        <Menu
          anchorEl={actionMenuAnchor}
          open={Boolean(actionMenuAnchor)}
          onClose={handleActionMenuClose}
          PaperProps={{
            sx: {
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
              minWidth: 200,
            }
          }}
        >
          <MenuItem onClick={() => handleViewAnalysis(selectedActionTransaction)}>
            <ListItemIcon><VisibilityIcon fontSize="small" color="primary" /></ListItemIcon>
            <ListItemText primary="View AI Analysis" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <MenuItem onClick={() => handleAction('flag')}>
            <ListItemIcon><FlagIcon fontSize="small" color="warning" /></ListItemIcon>
            <ListItemText primary="Flag Transaction" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <MenuItem onClick={() => handleAction('block')}>
            <ListItemIcon><BlockIcon fontSize="small" color="error" /></ListItemIcon>
            <ListItemText primary="Block Payment" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => handleAction('edit')}>
            <ListItemIcon><EditIcon fontSize="small" color="info" /></ListItemIcon>
            <ListItemText primary="Edit Details" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <MenuItem onClick={() => handleAction('delete')}>
            <ListItemIcon><DeleteIcon fontSize="small" color="error" /></ListItemIcon>
            <ListItemText primary="Delete" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
        </Menu>

        {/* AI Analysis Dialog */}
        <AIAnalysisDetail
          transaction={selectedTransaction}
          open={analysisDialogOpen}
          onClose={() => setAnalysisDialogOpen(false)}
        />

        {/* No Results for table views */}
        {selectedTab !== 3 && filteredTransactions.length === 0 && (
          <FadeIn>
            <Box sx={{ 
              textAlign: 'center', 
              py: 8,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Box sx={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 4,
              }}>
                <SearchIcon sx={{ fontSize: 48, color: '#9ca3af' }} />
              </Box>
              <Typography variant="h4" fontWeight="800" color="text.primary" gutterBottom>
                No Transactions Found
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400 }}>
                Try adjusting your filters or search terms
              </Typography>
              <Button 
                variant="contained" 
                onClick={clearFilters}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  fontWeight: 700,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 32px rgba(59, 130, 246, 0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Clear All Filters
              </Button>
            </Box>
          </FadeIn>
        )}

        {/* Bulk Actions Bar */}
        {selectedTab !== 3 && selectedRows.length > 0 && (
          <FadeIn>
            <Paper
              elevation={3}
              sx={{
                position: 'fixed',
                bottom: 32,
                left: '50%',
                transform: 'translateX(-50%)',
                p: 3,
                bgcolor: 'primary.main',
                color: 'white',
                borderRadius: 3,
                zIndex: 1000,
                minWidth: 400,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 16px 48px rgba(59, 130, 246, 0.4)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Typography variant="body1" fontWeight="800">
                    {selectedRows.length}
                  </Typography>
                </Box>
                <Typography variant="body1" fontWeight="800">
                  {selectedRows.length} transactions selected
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  size="medium"
                  sx={{ 
                    bgcolor: 'white', 
                    color: 'primary.main',
                    fontWeight: 700,
                    '&:hover': {
                      bgcolor: 'grey.100',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Bulk Actions
                </Button>
                <IconButton
                  size="medium"
                  sx={{ 
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                    }
                  }}
                  onClick={() => setSelectedRows([])}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Paper>
          </FadeIn>
        )}
      </Container>
    </Box>
  );
};

export default Transactions;
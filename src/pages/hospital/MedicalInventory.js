// File: src/screens/FraudDetection.jsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Paper,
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
  LinearProgress,
  Alert,
  AlertTitle,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormGroup,
  Slider,
  Switch,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Container,
  Grid,
  FormControl,
  InputLabel,
  Select,
  Breadcrumbs,
  Link,
  CardActions,
  TableFooter,
  Zoom,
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
  Compare as CompareIcon,
  Analytics as AnalyticsIcon,
  Psychology as PsychologyIcon,
  AutoFixHigh as AutoFixHighIcon,
  Speed as SpeedIcon,
  ShowChart as ShowChartIcon,
  Assessment as AssessmentIcon,
  History as HistoryIcon,
  Notifications as NotificationsIcon,
  NotificationsActive as NotificationsActiveIcon,
  Radar as RadarIcon,
  BubbleChart as BubbleChartIcon,
  ScatterPlot as ScatterPlotIcon,
  MultilineChart as MultilineChartIcon,
  TrendingFlat as TrendingFlatIcon,
  Lock as LockIcon,
  Fingerprint as FingerprintIcon,
  AccountTree as AccountTreeIcon,
  SecurityUpdateWarning as SecurityUpdateWarningIcon,
  GppMaybe as GppMaybeIcon,
  RemoveRedEye as RemoveRedEyeIcon,
  Rule as RuleIcon,
  Dangerous as DangerousIcon,
  TrackChanges as TrackChangesIcon,
  WhereToVote as WhereToVoteIcon,
  Insights as InsightsIcon,
  Dataset as DatasetIcon,
  Schema as SchemaIcon,
  Animation as AnimationIcon,
  PsychologyAlt as PsychologyAltIcon,
  Emergency as EmergencyIcon,
  CrisisAlert as CrisisAlertIcon,
  ThreatDetection as ThreatDetectionIcon,
  Biotech as BiotechIcon,
  PrecisionManufacturing as PrecisionManufacturingIcon,
  SmartToy as SmartToyIcon,
  AutoGraph as AutoGraphIcon,
  Polyline as PolylineIcon,
  TimelineOutlined as TimelineOutlinedIcon,
  ExpandMore as ExpandMoreIcon,
  ArrowForward as ArrowForwardIcon,
  PlayArrow as PlayArrowIcon,
  Pause as PauseIcon,
  Stop as StopIcon,
  RestartAlt as RestartAltIcon,
  SpeedOutlined as SpeedOutlinedIcon,
  DataThresholding as DataThresholdingIcon,
  DataSaverOn as DataSaverOnIcon,
  DataArray as DataArrayIcon,
  DataObject as DataObjectIcon,
  DataUsage as DataUsageIcon,
  SchemaOutlined as SchemaOutlinedIcon,
  DatasetOutlined as DatasetOutlinedIcon,
  AnalyticsOutlined as AnalyticsOutlinedIcon,
  ShowChartOutlined as ShowChartOutlinedIcon,
  TrendingUpOutlined as TrendingUpOutlinedIcon,
  TrendingDownOutlined as TrendingDownOutlinedIcon,
  TrendingFlatOutlined as TrendingFlatOutlinedIcon,
  RocketLaunch as RocketLaunchIcon,
  Dashboard as DashboardIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  FirstPage as FirstPageIcon,
  LastPage as LastPageIcon,
  KeyboardArrowLeft as KeyboardArrowLeftIcon,
  KeyboardArrowRight as KeyboardArrowRightIcon,
  ClearAll as ClearAllIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  CompareArrows as CompareArrowsIcon,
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
  RestoreFromTrash as RestoreFromTrashIcon,
  Restore as RestoreIcon,
  RestorePage as RestorePageIcon,
} from '@mui/icons-material';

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
      background: `linear-gradient(135deg, ${alpha('#ef4444', 0.9)} 0%, ${alpha('#f59e0b', 0.9)} 100%)`,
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
          bgcolor: alpha('#ef4444', 0.1),
          '&:hover': { bgcolor: alpha('#ef4444', 0.2) }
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
          bgcolor: alpha('#ef4444', 0.1),
          '&:hover': { bgcolor: alpha('#ef4444', 0.2) }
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
          bgcolor: alpha('#ef4444', 0.1),
          '&:hover': { bgcolor: alpha('#ef4444', 0.2) }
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
          bgcolor: alpha('#ef4444', 0.1),
          '&:hover': { bgcolor: alpha('#ef4444', 0.2) }
        }}
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
};

// Custom Anomaly Score Component
const AnomalyScoreIndicator = ({ score, size = 'medium' }) => {
  const getColor = (score) => {
    if (score >= 85) return '#ef4444';
    if (score >= 70) return '#f59e0b';
    if (score >= 50) return '#3b82f6';
    return '#10b981';
  };

  const color = getColor(score);
  const sizeMap = {
    small: { diameter: 32, fontSize: '0.75rem' },
    medium: { diameter: 48, fontSize: '1rem' },
    large: { diameter: 64, fontSize: '1.25rem' },
  };
  
  const { diameter, fontSize } = sizeMap[size];

  return (
    <Tooltip title={`Anomaly Score: ${score}/100`}>
      <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        <Box sx={{ position: 'relative' }}>
          <CircularProgress
            variant="determinate"
            value={100}
            size={diameter}
            thickness={3}
            sx={{ color: alpha('#e5e7eb', 0.5) }}
          />
          <CircularProgress
            variant="determinate"
            value={score}
            size={diameter}
            thickness={4}
            sx={{ 
              color,
              position: 'absolute',
              left: 0,
              animation: 'progressAnimation 1s ease-in-out',
              '@keyframes progressAnimation': {
                '0%': { strokeDasharray: '0 100' },
              }
            }}
          />
        </Box>
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography 
            variant={size === 'large' ? 'h6' : size === 'medium' ? 'body1' : 'caption'} 
            fontWeight="800" 
            color={color}
            sx={{ textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
          >
            {score}
          </Typography>
        </Box>
      </Box>
    </Tooltip>
  );
};

// Pattern Visualization Component
const PatternVisualization = ({ pattern }) => {
  const getPatternIcon = (type) => {
    switch (type) {
      case 'Temporal': return <TimelineIcon />;
      case 'Geographic': return <LocationOnIcon />;
      case 'Behavioral': return <PsychologyIcon />;
      case 'Amount': return <AccountBalanceIcon />;
      case 'Velocity': return <SpeedIcon />;
      default: return <RadarIcon />;
    }
  };

  const getPatternColor = (type) => {
    switch (type) {
      case 'Temporal': return '#3b82f6';
      case 'Geographic': return '#10b981';
      case 'Behavioral': return '#8b5cf6';
      case 'Amount': return '#ef4444';
      case 'Velocity': return '#f59e0b';
      default: return '#64748b';
    }
  };

  const color = getPatternColor(pattern.type);
  
  return (
    <ModernCard>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Box sx={{ 
            p: 1.5, 
            bgcolor: alpha(color, 0.1),
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {React.cloneElement(getPatternIcon(pattern.type), { sx: { color, fontSize: 24 } })}
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" fontWeight="700" gutterBottom>
              {pattern.name}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {pattern.type} Pattern
            </Typography>
          </Box>
          <Chip
            label={`${pattern.confidence}%`}
            size="small"
            sx={{
              bgcolor: alpha(pattern.confidence >= 90 ? '#10b981' : pattern.confidence >= 80 ? '#f59e0b' : '#ef4444', 0.1),
              color: pattern.confidence >= 90 ? '#10b981' : pattern.confidence >= 80 ? '#f59e0b' : '#ef4444',
              fontWeight: 700,
            }}
          />
        </Box>

        <Typography variant="body2" color="text.secondary" paragraph sx={{ lineHeight: 1.6, mb: 3 }}>
          {pattern.description}
        </Typography>

        <Divider sx={{ my: 2, opacity: 0.3 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="caption" color="text.secondary" gutterBottom>
              Detected
            </Typography>
            <Typography variant="h6" fontWeight="800">
              {pattern.detectedCount} times
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="caption" color="text.secondary" gutterBottom>
              Last Detected
            </Typography>
            <Typography variant="body2" fontWeight="600">
              {pattern.lastDetected}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </ModernCard>
  );
};

// Alert Timeline Component
const AlertTimeline = ({ alerts }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <ModernCard gradient>
      <CardContent sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, fontWeight: 800 }}>
          <TimelineIcon /> Alert Timeline
        </Typography>
        
        <Box sx={{ height: 120, position: 'relative', mb: 3 }}>
          {/* Timeline visualization */}
          <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center' }}>
            <Box sx={{ flex: 1, height: 3, bgcolor: 'rgba(0, 0, 0, 0.06)', position: 'relative', borderRadius: 1.5 }}>
              {alerts.slice(0, 5).map((alert, index) => {
                const severityColor = alert.severity === 'Critical' ? '#ef4444' : 
                                     alert.severity === 'High' ? '#f59e0b' : '#3b82f6';
                return (
                  <Tooltip key={index} title={`${alert.type} - ${alert.time}`}>
                    <Box
                      sx={{
                        position: 'absolute',
                        left: `${(index / 4) * 100}%`,
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        bgcolor: severityColor,
                        border: '3px solid white',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translate(-50%, -50%) scale(1.2)',
                          boxShadow: `0 8px 20px ${alpha(severityColor, 0.4)}`,
                        }
                      }}
                    />
                  </Tooltip>
                );
              })}
            </Box>
          </Box>
        </Box>

        <Accordion 
          expanded={expanded} 
          onChange={() => setExpanded(!expanded)}
          sx={{ 
            boxShadow: 'none',
            bgcolor: 'transparent',
            '&:before': { display: 'none' },
            border: '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: '12px !important',
            overflow: 'hidden',
          }}
        >
          <AccordionSummary 
            expandIcon={<ExpandMoreIcon />}
            sx={{ 
              minHeight: 48,
              '& .MuiAccordionSummary-content': { 
                my: 1,
                alignItems: 'center',
                gap: 1
              }
            }}
          >
            <Typography variant="body2" fontWeight="600">
              Recent Alert Details
            </Typography>
            <Chip
              label={`${alerts.length} alerts`}
              size="small"
              sx={{ height: 24, fontSize: '0.75rem', bgcolor: 'rgba(0, 0, 0, 0.04)' }}
            />
          </AccordionSummary>
          <AccordionDetails sx={{ pt: 0 }}>
            <Stack spacing={2}>
              {alerts.slice(0, 3).map((alert, index) => {
                const severityColor = alert.severity === 'Critical' ? '#ef4444' : 
                                     alert.severity === 'High' ? '#f59e0b' : '#3b82f6';
                return (
                  <Box key={index} sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 3, 
                    p: 2,
                    borderRadius: 2,
                    bgcolor: alpha(severityColor, 0.03),
                    border: `1px solid ${alpha(severityColor, 0.1)}`,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: alpha(severityColor, 0.05),
                      transform: 'translateX(4px)',
                    }
                  }}>
                    <Box sx={{ 
                      width: 12, 
                      height: 12, 
                      borderRadius: '50%',
                      bgcolor: severityColor,
                      flexShrink: 0,
                    }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" fontWeight="600">
                        {alert.type}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {alert.time}
                      </Typography>
                    </Box>
                    <Chip
                      label={alert.severity}
                      size="small"
                      sx={{
                        bgcolor: alpha(severityColor, 0.1),
                        color: severityColor,
                        fontWeight: 700,
                        fontSize: '0.75rem',
                      }}
                    />
                  </Box>
                );
              })}
            </Stack>
          </AccordionDetails>
        </Accordion>
      </CardContent>
    </ModernCard>
  );
};

// Initialize fraud detection data in localStorage
const initializeFraudDetectionData = () => {
  const savedData = localStorage.getItem('aiFraudDetectionData');
  const oneHourAgo = Date.now() - 3600000;
  const lastUpdated = localStorage.getItem('fraudDetectionLastUpdated');

  if (savedData && lastUpdated && parseInt(lastUpdated) > oneHourAgo) {
    return JSON.parse(savedData);
  }

  // Generate mock fraud alerts
  const alertTypes = [
    'Unusual Transaction Amount', 
    'Geographic Anomaly',
    'Velocity Alert',
    'Behavior Pattern Change',
    'New Device Detection',
    'Time Anomaly',
    'Vendor Risk Alert',
    'Payment Method Change',
    'Account Takeover Attempt',
    'Suspicious Pattern Match'
  ];

  const vendors = [
    'Amazon Web Services', 'Microsoft Azure', 'Google Cloud Platform', 
    'Salesforce', 'Adobe Creative Cloud', 'Zoom Enterprise'
  ];

  const generateFraudAlert = (index) => {
    const type = alertTypes[Math.floor(Math.random() * alertTypes.length)];
    const severity = Math.random() > 0.7 ? 'Critical' : 
                     Math.random() > 0.5 ? 'High' : 'Medium';
    
    const anomalyScore = Math.floor(Math.random() * 40) + 60; // 60-100
    const confidence = Math.floor(Math.random() * 20) + 80; // 80-100
    
    return {
      id: `FRAUD-${5000 + index}`,
      transactionId: `TXN-${10000 + Math.floor(Math.random() * 500)}`,
      type,
      severity,
      anomalyScore,
      confidence,
      detectedAt: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      status: Math.random() > 0.7 ? 'Investigated' : 
              Math.random() > 0.5 ? 'In Progress' : 'New',
      amount: parseFloat((Math.random() * 20000 + 1000).toFixed(2)),
      vendor: vendors[Math.floor(Math.random() * vendors.length)],
      location: ['US-East', 'US-West', 'EU-Central', 'Asia-Pacific'][Math.floor(Math.random() * 4)],
      device: ['Desktop Web', 'Mobile App', 'API'][Math.floor(Math.random() * 3)],
      user: ['John Smith', 'Emma Wilson', 'Michael Chen'][Math.floor(Math.random() * 3)],
      pattern: ['Temporal', 'Geographic', 'Behavioral', 'Amount', 'Velocity'][Math.floor(Math.random() * 5)],
      description: `AI detected ${type.toLowerCase()} for transaction ${Math.floor(Math.random() * 10000) + 10000}`,
      riskFactors: Array.from({ length: Math.floor(Math.random() * 3) + 1 }, (_, i) => 
        ['Unusual amount', 'New location', 'Velocity spike', 'Pattern match'][i]
      ),
      actionRequired: severity === 'Critical' || Math.random() > 0.5,
      assignedTo: severity === 'Critical' ? 'Security Team' : null,
    };
  };

  const fraudAlerts = Array.from({ length: 25 }, (_, i) => generateFraudAlert(i));

  // Generate detection patterns
  const detectionPatterns = [
    {
      id: 'P1',
      name: 'Velocity Pattern',
      type: 'Velocity',
      description: 'Detects unusual frequency of transactions from same source within short time periods',
      confidence: 92.5,
      detectedCount: 18,
      lastDetected: '2 hours ago',
    },
    {
      id: 'P2',
      name: 'Geographic Jump',
      type: 'Geographic',
      description: 'Identifies impossible travel between geographically distant locations',
      confidence: 96.2,
      detectedCount: 12,
      lastDetected: '5 hours ago',
    },
    {
      id: 'P3',
      name: 'Amount Anomaly',
      type: 'Amount',
      description: 'Flags transactions significantly above historical vendor payment averages',
      confidence: 88.7,
      detectedCount: 24,
      lastDetected: '1 hour ago',
    },
    {
      id: 'P4',
      name: 'Temporal Pattern',
      type: 'Temporal',
      description: 'Detects transactions at unusual business hours or weekends',
      confidence: 85.4,
      detectedCount: 15,
      lastDetected: '3 hours ago',
    },
    {
      id: 'P5',
      name: 'Behavioral Change',
      type: 'Behavioral',
      description: 'Identifies sudden changes in established user behavior patterns',
      confidence: 90.1,
      detectedCount: 8,
      lastDetected: '6 hours ago',
    },
  ];

  // Generate historical fraud cases
  const historicalCases = [
    {
      id: 'HC1',
      date: '2024-01-15',
      type: 'Account Takeover',
      amount: 45200,
      status: 'Resolved',
      method: 'Phishing Attack',
      resolution: 'Funds recovered, account secured with MFA',
      learnings: 'Implemented multi-factor authentication for all sensitive accounts',
    },
    {
      id: 'HC2',
      date: '2024-02-03',
      type: 'Vendor Fraud',
      amount: 28750,
      status: 'Resolved',
      method: 'Fake Invoice Scheme',
      resolution: 'Payment blocked, legal action initiated against vendor',
      learnings: 'Enhanced vendor verification process with AI validation',
    },
    {
      id: 'HC3',
      date: '2024-02-20',
      type: 'Payment Diversion',
      amount: 63500,
      status: 'Under Investigation',
      method: 'Email Compromise Attack',
      resolution: '90% funds recovered, investigation ongoing',
      learnings: 'Improved email security protocols and sender verification',
    },
    {
      id: 'HC4',
      date: '2024-03-08',
      type: 'Duplicate Payments',
      amount: 15200,
      status: 'Resolved',
      method: 'System Configuration Error',
      resolution: 'Refund processed, system reconfigured',
      learnings: 'Enhanced duplicate detection system with machine learning',
    },
  ];

  // Generate AI model statistics
  const aiStats = {
    totalAlerts: fraudAlerts.length,
    criticalAlerts: fraudAlerts.filter(a => a.severity === 'Critical').length,
    detectionRate: 97.3,
    falsePositiveRate: 2.1,
    avgResponseTime: 32, // minutes
    preventedLoss: 1250000,
    modelVersion: 'FraudDetect-v3.2.1',
    lastTraining: new Date(Date.now() - 86400000).toISOString(),
    activePatterns: detectionPatterns.length,
    accuracyRate: 95.8,
  };

  // Generate timeline alerts
  const timelineAlerts = Array.from({ length: 8 }, (_, i) => ({
    id: `TL-${i}`,
    type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
    severity: ['Critical', 'High', 'Medium'][Math.floor(Math.random() * 3)],
    time: `${Math.floor(Math.random() * 12) + 1}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')} ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
  }));

  const data = {
    fraudAlerts,
    detectionPatterns,
    historicalCases,
    timelineAlerts,
    aiStats,
    filters: {
      severities: ['Critical', 'High', 'Medium', 'Low'],
      statuses: ['New', 'In Progress', 'Investigated', 'Resolved'],
      patterns: detectionPatterns.map(p => p.type),
      dateRange: '7d',
    },
    lastUpdated: new Date().toISOString(),
  };

  localStorage.setItem('aiFraudDetectionData', JSON.stringify(data));
  localStorage.setItem('fraudDetectionLastUpdated', Date.now().toString());
  
  return data;
};

// Helper functions
const getSeverityColor = (severity) => {
  switch (severity) {
    case 'Critical': return '#ef4444';
    case 'High': return '#f59e0b';
    case 'Medium': return '#3b82f6';
    case 'Low': return '#10b981';
    default: return '#64748b';
  }
};

const getStatusColor = (status) => {
  switch (status) {
    case 'New': return '#3b82f6';
    case 'In Progress': return '#f59e0b';
    case 'Investigated': return '#8b5cf6';
    case 'Resolved': return '#10b981';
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
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatTimeAgo = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
};

// Metric Card Component
const MetricCard = ({ title, value, icon, color, subtitle, trend, loading = false }) => (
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
        {!loading && trend !== undefined && (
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
                bgcolor: trend > 0 ? alpha('#ef4444', 0.1) : alpha('#10b981', 0.1),
                mr: 1.5,
              }}
            >
              {trend > 0 ? (
                <TrendingUpIcon sx={{ 
                  fontSize: 16, 
                  color: trend > 0 ? '#ef4444' : '#10b981' 
                }} />
              ) : (
                <TrendingDownIcon sx={{ fontSize: 16, color: '#10b981' }} />
              )}
            </Box>
            <Box>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  color: trend > 0 ? '#ef4444' : '#10b981',
                  fontSize: 16,
                  display: 'block',
                }}
              >
                {trend > 0 ? '+' : ''}{trend}%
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

// Fraud Alert Detail Component
const FraudAlertDetail = ({ alert, open, onClose, onAction }) => {
  const [action, setAction] = useState('');
  const [notes, setNotes] = useState('');
  const [assignedTo, setAssignedTo] = useState(alert?.assignedTo || '');
  const theme = useTheme();

  if (!alert) return null;

  const handleSubmit = () => {
    onAction(alert.id, action, notes, assignedTo);
    onClose();
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'investigate': return 'warning';
      case 'resolve': return 'success';
      case 'escalate': return 'error';
      case 'ignore': return 'default';
      default: return 'primary';
    }
  };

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
          boxShadow: '0 32px 64px rgba(0, 0, 0, 0.1)',
        }
      }}
    >
      <DialogTitle sx={{ p: 4, borderBottom: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box sx={{
              width: 56,
              height: 56,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(239, 68, 68, 0.3)',
            }}>
              <CrisisAlertIcon sx={{ fontSize: 28, color: 'white' }} />
            </Box>
            <Box>
              <Typography variant="h4" fontWeight="800">
                Fraud Alert Analysis
              </Typography>
              <Typography variant="body2" color="text.secondary">
                AI-powered fraud detection review
              </Typography>
            </Box>
          </Box>
          <Chip
            label={alert.severity}
            size="medium"
            sx={{
              bgcolor: alpha(getSeverityColor(alert.severity), 0.1),
              color: getSeverityColor(alert.severity),
              fontWeight: 800,
              fontSize: '0.875rem',
              height: 32,
            }}
          />
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 4 }}>
        <Stack spacing={4}>
          {/* Alert Overview */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Alert Overview
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h5" fontWeight="800" gutterBottom>
                    {alert.type}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {alert.description}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mt: 2 }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Detected</Typography>
                      <Typography variant="body2" fontWeight="600">{formatTimeAgo(alert.detectedAt)}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Pattern</Typography>
                      <Typography variant="body2" fontWeight="600">{alert.pattern}</Typography>
                    </Box>
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'center', ml: 4 }}>
                  <AnomalyScoreIndicator score={alert.anomalyScore} size="medium" />
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    AI Confidence: {alert.confidence}%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </ModernCard>

          {/* Transaction Details */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom sx={{ mb: 3 }}>
                Transaction Details
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={6} md={3}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Transaction ID</Typography>
                    <Typography variant="body1" fontWeight="700">{alert.transactionId}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Amount</Typography>
                    <Typography variant="h5" fontWeight="800" color="error">
                      {formatCurrency(alert.amount)}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Vendor</Typography>
                    <Typography variant="body1" fontWeight="600">{alert.vendor}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">User</Typography>
                    <Typography variant="body1">{alert.user}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOnIcon fontSize="small" color="action" />
                    <Typography variant="body2">{alert.location}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DeviceUnknownIcon fontSize="small" color="action" />
                    <Typography variant="body2">{alert.device}</Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </ModernCard>

          {/* Risk Factors */}
          {alert.riskFactors && alert.riskFactors.length > 0 && (
            <ModernCard hover={false}>
              <CardContent>
                <Typography variant="h6" fontWeight="700" gutterBottom>
                  Detected Risk Factors
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {alert.riskFactors.map((factor, index) => (
                    <Chip
                      key={index}
                      label={factor}
                      size="medium"
                      icon={<WarningIcon />}
                      sx={{ 
                        bgcolor: alpha('#f59e0b', 0.1), 
                        color: '#f59e0b',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                      }}
                    />
                  ))}
                </Box>
              </CardContent>
            </ModernCard>
          )}

          {/* AI Insights */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                AI Pattern Analysis
              </Typography>
              <Alert 
                severity={alert.severity === 'Critical' ? "error" : alert.severity === 'High' ? "warning" : "info"}
                sx={{
                  borderRadius: 2,
                  bgcolor: alert.severity === 'Critical' ? alpha('#ef4444', 0.05) : 
                          alert.severity === 'High' ? alpha('#f59e0b', 0.05) : 
                          alpha('#3b82f6', 0.05),
                  border: `1px solid ${alert.severity === 'Critical' ? alpha('#ef4444', 0.2) : 
                          alert.severity === 'High' ? alpha('#f59e0b', 0.2) : 
                          alpha('#3b82f6', 0.2)}`,
                }}
              >
                <AlertTitle sx={{ fontWeight: 700 }}>
                  {alert.pattern} Pattern Detected
                </AlertTitle>
                This transaction exhibits characteristics matching known fraud patterns.
                {alert.severity === 'Critical' && ' Immediate action is recommended.'}
              </Alert>
            </CardContent>
          </ModernCard>

          {/* Action Required */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom sx={{ mb: 3 }}>
                Required Action
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <TextField
                  fullWidth
                  label="Assign To"
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  placeholder="Enter team or user name"
                  size="medium"
                  sx={{ mb: 3 }}
                  InputProps={{
                    sx: { borderRadius: 2 }
                  }}
                />
              </Box>

              <RadioGroup value={action} onChange={(e) => setAction(e.target.value)}>
                <FormControlLabel
                  value="investigate"
                  control={<Radio sx={{ color: '#f59e0b', '&.Mui-checked': { color: '#f59e0b' } }} />}
                  label={
                    <ActionOption
                      title="Mark as Investigating"
                      description="Assign to security team for detailed investigation"
                      icon={<RemoveRedEyeIcon />}
                      color="#f59e0b"
                    />
                  }
                  sx={{ mb: 2 }}
                />
                <FormControlLabel
                  value="resolve"
                  control={<Radio sx={{ color: '#10b981', '&.Mui-checked': { color: '#10b981' } }} />}
                  label={
                    <ActionOption
                      title="Mark as Resolved"
                      description="Alert has been addressed and resolved"
                      icon={<CheckCircleIcon />}
                      color="#10b981"
                    />
                  }
                  sx={{ mb: 2 }}
                />
                <FormControlLabel
                  value="escalate"
                  control={<Radio sx={{ color: '#ef4444', '&.Mui-checked': { color: '#ef4444' } }} />}
                  label={
                    <ActionOption
                      title="Escalate to Critical"
                      description="Requires immediate senior management attention"
                      icon={<CheckCircleIcon />}
                      color="#ef4444"
                    />
                  }
                  sx={{ mb: 2 }}
                />
                <FormControlLabel
                  value="ignore"
                  control={<Radio />}
                  label={
                    <ActionOption
                      title="Mark as False Positive"
                      description="Legitimate transaction, no action needed"
                      icon={<ErrorIcon />}
                      color="#64748b"
                    />
                  }
                />
              </RadioGroup>

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Investigation Notes"
                placeholder="Add notes, findings, or reasoning for your decision..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                sx={{ mt: 3 }}
                InputProps={{
                  sx: { borderRadius: 2 }
                }}
              />
            </CardContent>
          </ModernCard>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 4, borderTop: 1, borderColor: 'divider', gap: 2 }}>
        <Button 
          onClick={onClose}
          sx={{ 
            px: 4, 
            py: 1.5, 
            borderRadius: 3,
            fontWeight: 700,
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!action}
          sx={{ 
            px: 4, 
            py: 1.5, 
            borderRadius: 3,
            background: `linear-gradient(135deg, ${getSeverityColor(alert.severity)} 0%, ${alpha(getSeverityColor(alert.severity), 0.8)} 100%)`,
            fontWeight: 700,
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: `0 12px 32px ${alpha(getSeverityColor(alert.severity), 0.4)}`,
            },
            transition: 'all 0.3s ease',
          }}
        >
          Submit Action
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// Action Option Component
const ActionOption = ({ title, description, icon, color }) => (
  <Box sx={{ 
    display: 'flex', 
    alignItems: 'flex-start', 
    gap: 2,
    p: 2,
    borderRadius: 2,
    border: '1px solid',
    borderColor: 'divider',
    transition: 'all 0.2s ease',
    '&:hover': {
      bgcolor: alpha(color, 0.05),
      borderColor: color,
    }
  }}>
    <Box sx={{ 
      p: 1, 
      bgcolor: alpha(color, 0.1),
      borderRadius: 1.5,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {React.cloneElement(icon, { sx: { color, fontSize: 20 } })}
    </Box>
    <Box>
      <Typography variant="body2" fontWeight="600">
        {title}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {description}
      </Typography>
    </Box>
  </Box>
);

// Historical Case Component
const HistoricalCase = ({ case: fraudCase }) => {
  const color = fraudCase.status === 'Resolved' ? '#10b981' : '#f59e0b';
  
  return (
    <ModernCard>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {new Date(fraudCase.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </Typography>
            <Typography variant="h6" fontWeight="700" gutterBottom>
              {fraudCase.type}
            </Typography>
          </Box>
          <Chip
            label={fraudCase.status}
            size="small"
            sx={{
              bgcolor: alpha(color, 0.1),
              color: color,
              fontWeight: 700,
            }}
          />
        </Box>

        <Typography variant="h5" fontWeight="800" color="error" gutterBottom>
          {formatCurrency(fraudCase.amount)}
        </Typography>

        <Typography variant="body2" color="text.secondary" paragraph>
          Method: {fraudCase.method}
        </Typography>

        <Divider sx={{ my: 2, opacity: 0.3 }} />

        <Box>
          <Typography variant="caption" color="text.secondary" gutterBottom sx={{ fontWeight: 600 }}>
            Resolution
          </Typography>
          <Typography variant="body2" paragraph sx={{ lineHeight: 1.6 }}>
            {fraudCase.resolution}
          </Typography>
          <Typography variant="caption" color="text.secondary" gutterBottom sx={{ fontWeight: 600 }}>
            Key Learnings
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
            {fraudCase.learnings}
          </Typography>
        </Box>
      </CardContent>
    </ModernCard>
  );
};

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
  const theme = useTheme();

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
                {transaction.transactionId} • {transaction.pattern}
              </Typography>
            </Box>
            <AnomalyScoreIndicator score={transaction.anomalyScore} size="small" />
          </Box>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" fontWeight="800" color="error">
              {formatCurrency(transaction.amount)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {transaction.type}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Chip
              label={transaction.severity}
              size="small"
              sx={{
                bgcolor: alpha(getSeverityColor(transaction.severity), 0.1),
                color: getSeverityColor(transaction.severity),
                fontWeight: 700,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {formatTimeAgo(transaction.detectedAt)}
            </Typography>
          </Box>
          
          {transaction.riskFactors.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                Risk Factors:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {transaction.riskFactors.slice(0, 2).map((indicator, index) => (
                  <Chip
                    key={index}
                    size="small"
                    label={indicator}
                    sx={{ 
                      bgcolor: alpha('#f59e0b', 0.1), 
                      color: '#f59e0b',
                      fontSize: '0.7rem',
                      fontWeight: 600,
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

  const severityColor = getSeverityColor(transaction.severity);
  const statusColor = getStatusColor(transaction.status);

  return (
    <TableRow 
      hover
      selected={isSelected}
      sx={{ 
        '&:hover': { 
          backgroundColor: alpha(severityColor, 0.02),
        },
        '&.Mui-selected': {
          backgroundColor: alpha(severityColor, 0.04),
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
            {transaction.transactionId}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {transaction.pattern}
          </Typography>
        </Box>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar 
            sx={{ 
              width: 40, 
              height: 40, 
              bgcolor: alpha(severityColor, 0.1),
              color: severityColor,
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
              {transaction.type}
            </Typography>
          </Box>
        </Box>
      </TableCell>
      <TableCell align="right">
        <Typography variant="h6" fontWeight="800" color="error">
          {formatCurrency(transaction.amount)}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {transaction.device}
        </Typography>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <AnomalyScoreIndicator score={transaction.anomalyScore} />
          <Box>
            <Chip
              size="small"
              label={transaction.severity}
              sx={{
                bgcolor: alpha(severityColor, 0.1),
                color: severityColor,
                fontWeight: 700,
              }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
              {transaction.confidence}% confidence
            </Typography>
          </Box>
        </Box>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, maxWidth: 200 }}>
          {transaction.riskFactors.slice(0, 2).map((factor, index) => (
            <Chip
              key={index}
              size="small"
              label={factor}
              sx={{ 
                bgcolor: alpha('#f59e0b', 0.1), 
                color: '#f59e0b',
                fontSize: '0.75rem',
                fontWeight: 600,
              }}
            />
          ))}
          {transaction.riskFactors.length > 2 && (
            <Tooltip title={transaction.riskFactors.slice(2).join(', ')}>
              <Chip
                size="small"
                label={`+${transaction.riskFactors.length - 2}`}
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
            bgcolor: alpha(statusColor, 0.1),
            color: statusColor,
            fontWeight: 700,
          }}
        />
      </TableCell>
      <TableCell>
        <Typography variant="body1" fontWeight="600">
          {formatTimeAgo(transaction.detectedAt)}
        </Typography>
      </TableCell>
      <TableCell align="center">
        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
          <IconButton 
            size="small"
            onClick={() => onViewAnalysis(transaction)}
            sx={{
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.2) }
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

// Main Fraud Detection Component
const FraudDetection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [fraudData, setFraudData] = useState({
    fraudAlerts: [],
    detectionPatterns: [],
    historicalCases: [],
    timelineAlerts: [],
    aiStats: {},
    filters: {}
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeverities, setSelectedSeverities] = useState([]);
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [selectedPatterns, setSelectedPatterns] = useState([]);
  const [confidenceThreshold, setConfidenceThreshold] = useState(75);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [aiModelActive, setAiModelActive] = useState(true);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: 'detectedAt', direction: 'desc' });
  const [selectedRows, setSelectedRows] = useState([]);
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [selectedActionAlert, setSelectedActionAlert] = useState(null);

  useEffect(() => {
    loadFraudData();
  }, []);

  const loadFraudData = () => {
    setIsLoading(true);
    setTimeout(() => {
      const data = initializeFraudDetectionData();
      setFraudData(data);
      setIsLoading(false);
    }, 800);
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

  const handleSeverityFilter = (severity) => {
    const newSelection = selectedSeverities.includes(severity)
      ? selectedSeverities.filter(s => s !== severity)
      : [...selectedSeverities, severity];
    setSelectedSeverities(newSelection);
    setPage(0);
  };

  const handleStatusFilter = (status) => {
    const newSelection = selectedStatuses.includes(status)
      ? selectedStatuses.filter(s => s !== status)
      : [...selectedStatuses, status];
    setSelectedStatuses(newSelection);
    setPage(0);
  };

  const handlePatternFilter = (pattern) => {
    const newSelection = selectedPatterns.includes(pattern)
      ? selectedPatterns.filter(p => p !== pattern)
      : [...selectedPatterns, pattern];
    setSelectedPatterns(newSelection);
    setPage(0);
  };

  const handleFilterMenuOpen = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterMenuClose = () => {
    setFilterAnchorEl(null);
  };

  const handleViewAlert = (alert) => {
    setSelectedAlert(alert);
    setDetailDialogOpen(true);
  };

  const handleAlertAction = (alertId, action, notes, assignedTo) => {
    const updatedAlerts = fraudData.fraudAlerts.map(alert => {
      if (alert.id === alertId) {
        let newStatus = alert.status;
        if (action === 'investigate') newStatus = 'In Progress';
        if (action === 'resolve') newStatus = 'Resolved';
        if (action === 'ignore') newStatus = 'Investigated';
        
        return {
          ...alert,
          status: newStatus,
          assignedTo: assignedTo || alert.assignedTo,
          notes: notes,
          actionTaken: action,
          actionTakenAt: new Date().toISOString(),
        };
      }
      return alert;
    });

    const updatedData = {
      ...fraudData,
      fraudAlerts: updatedAlerts,
    };

    setFraudData(updatedData);
    localStorage.setItem('aiFraudDetectionData', JSON.stringify(updatedData));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSeverities([]);
    setSelectedStatuses([]);
    setSelectedPatterns([]);
    setConfidenceThreshold(75);
    setPage(0);
    setSelectedRows([]);
  };

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
    setPage(0);
    setSelectedRows([]);
  };

  const toggleAiModel = () => {
    setAiModelActive(!aiModelActive);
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
      const newSelected = filteredAlerts.map((n) => n.id);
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

  const handleActionMenuOpen = (event, alert) => {
    event.stopPropagation();
    setSelectedActionAlert(alert);
    setActionMenuAnchor(event.currentTarget);
  };

  const handleActionMenuClose = () => {
    setActionMenuAnchor(null);
    setSelectedActionAlert(null);
  };

  const handleAction = (action) => {
    console.log(`${action} alert ${selectedActionAlert?.id}`);
    handleActionMenuClose();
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
              color: 'error.main',
              animation: 'spin 1.5s linear infinite',
            }} 
          />
          <CrisisAlertIcon 
            sx={{ 
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: 32,
              color: 'error.main',
            }} 
          />
        </Box>
        <Typography variant="h4" fontWeight="800" gutterBottom>
          Loading Fraud Detection System
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Initializing AI-powered anomaly detection...
        </Typography>
      </Box>
    );
  }

  const { fraudAlerts = [], detectionPatterns = [], historicalCases = [], timelineAlerts = [], aiStats = {}, filters = {} } = fraudData;

  // Filter alerts based on selected tab
  let filteredAlerts = fraudAlerts || [];
  let tabTitle = "All Alerts";
  
  switch (selectedTab) {
    case 1:
      filteredAlerts = fraudAlerts.filter(a => a.severity === 'Critical');
      tabTitle = "Critical Alerts";
      break;
    case 2:
      filteredAlerts = fraudAlerts.filter(a => a.status === 'New' || a.status === 'In Progress');
      tabTitle = "Pending Review";
      break;
    case 3: // Patterns tab
      tabTitle = "Pattern Analysis";
      break;
    default: // All Alerts tab
      filteredAlerts = fraudAlerts;
      tabTitle = "All Alerts";
  }

  // Apply additional filters (search, severities, statuses, patterns) for non-patterns tabs
  if (selectedTab !== 3) {
    filteredAlerts = filteredAlerts.filter(alert => {
      const matchesSearch = 
        alert.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.user.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSeverity = selectedSeverities.length === 0 || 
        selectedSeverities.includes(alert.severity);

      const matchesStatus = selectedStatuses.length === 0 || 
        selectedStatuses.includes(alert.status);

      const matchesPattern = selectedPatterns.length === 0 || 
        selectedPatterns.includes(alert.pattern);

      const matchesConfidence = alert.confidence >= confidenceThreshold;

      return matchesSearch && matchesSeverity && matchesStatus && matchesPattern && matchesConfidence;
    });
  }

  // Sort alerts (only for table views)
  if (selectedTab !== 3 && sortConfig.key) {
    filteredAlerts.sort((a, b) => {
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
  const paginatedAlerts = selectedTab !== 3 ? filteredAlerts.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  ) : [];

  // Render different content based on selected tab
  const renderTabContent = () => {
    switch (selectedTab) {
      case 3: // Patterns tab
        return (
          <StaggerContainer stagger={100}>
            <Stack spacing={4}>
              {/* Pattern Analysis Header */}
              <ModernCard gradient>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                    <Box>
                      <Typography variant="h3" fontWeight="800" gutterBottom>
                        AI Pattern Recognition Analysis
                      </Typography>
                      <Typography variant="h6" color="text.secondary">
                        Advanced pattern detection and behavioral analysis for fraud prevention
                      </Typography>
                    </Box>
                    <Box sx={{
                      width: 64,
                      height: 64,
                      borderRadius: 3,
                      background: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 8px 24px rgba(124, 58, 237, 0.3)',
                    }}>
                      <RadarIcon sx={{ fontSize: 32, color: 'white' }} />
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <GradientBadge icon={TrackChangesIcon}>
                      Real-time Pattern Detection
                    </GradientBadge>
                    <GradientBadge icon={AutoGraphIcon}>
                      Behavioral Analysis
                    </GradientBadge>
                    <GradientBadge icon={InsightsIcon}>
                      Predictive Modeling
                    </GradientBadge>
                  </Box>
                </CardContent>
              </ModernCard>

              {/* Detection Patterns */}
              <Box>
                <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, fontWeight: 800 }}>
                  <TrackChangesIcon /> Detection Pattern Analysis
                </Typography>
                <Grid container spacing={3}>
                  {detectionPatterns.map((pattern) => (
                    <Grid key={pattern.id} item xs={12} sm={6} lg={4}>
                      <PatternVisualization pattern={pattern} />
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Historical Cases */}
              <Box>
                <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, fontWeight: 800 }}>
                  <HistoryIcon /> Historical Fraud Cases
                </Typography>
                <Grid container spacing={3}>
                  {historicalCases.map((fraudCase) => (
                    <Grid key={fraudCase.id} item xs={12} sm={6} md={3}>
                      <HistoricalCase case={fraudCase} />
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Alert Timeline */}
              <AlertTimeline alerts={timelineAlerts} />
            </Stack>
          </StaggerContainer>
        );

      default: // Table views (All, Critical, Pending)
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
                        {selectedTab === 1 && 'Critical severity alerts requiring immediate attention'}
                        {selectedTab === 2 && 'Alerts pending investigation or resolution'}
                        {selectedTab === 0 && 'All fraud alerts detected by AI system'}
                      </Typography>
                    </Box>
                    <GradientBadge>
                      {filteredAlerts.length} alerts
                    </GradientBadge>
                  </Box>
                </Box>
                
                {isMobile ? (
                  // Mobile view
                  <Box sx={{ p: 2 }}>
                    {paginatedAlerts.map((alert) => (
                      <TransactionRow
                        key={alert.id}
                        transaction={alert}
                        isSelected={selectedRows.includes(alert.id)}
                        onSelect={handleSelectRow}
                        onActionMenuOpen={handleActionMenuOpen}
                        onViewAnalysis={handleViewAlert}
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
                              indeterminate={selectedRows.length > 0 && selectedRows.length < filteredAlerts.length}
                              checked={filteredAlerts.length > 0 && selectedRows.length === filteredAlerts.length}
                              onChange={handleSelectAllRows}
                              color="primary"
                            />
                          </TableCell>
                          {[
                            { key: 'transactionId', label: 'TRANSACTION ID' },
                            { key: 'vendor', label: 'VENDOR' },
                            { key: 'amount', label: 'AMOUNT', align: 'right' },
                            { key: 'severity', label: 'SEVERITY' },
                            { key: 'riskFactors', label: 'RISK FACTORS' },
                            { key: 'status', label: 'STATUS' },
                            { key: 'detectedAt', label: 'DETECTED' },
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
                        {paginatedAlerts.map((alert) => (
                          <TransactionRow
                            key={alert.id}
                            transaction={alert}
                            isSelected={selectedRows.includes(alert.id)}
                            onSelect={handleSelectRow}
                            onActionMenuOpen={handleActionMenuOpen}
                            onViewAnalysis={handleViewAlert}
                            sortConfig={sortConfig}
                          />
                        ))}
                      </TableBody>
                      <TableFooter>
                        <TableRow>
                          <TablePagination
                            rowsPerPageOptions={[5, 10, 25, 50]}
                            colSpan={9}
                            count={filteredAlerts.length}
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
      background: 'linear-gradient(135deg, #fef2f2 0%, #fef2f2 50%, #f0f9ff 100%)',
      pb: 6,
    }}>
      {/* Header */}
      <FadeIn delay={100}>
        <Box sx={{ 
          p: { xs: 3, md: 4 }, 
          background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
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
                  <CrisisAlertIcon sx={{ fontSize: 40 }} />
                  <Typography variant="h3" fontWeight="800">
                    Fraud Detection & Alerts
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600 }}>
                  AI-powered anomaly detection and pattern recognition system
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={() => console.log('Export alerts')}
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
                  onClick={loadFraudData}
                  size={isMobile ? "small" : "large"}
                  sx={{ 
                    background: 'rgba(255, 255, 255, 0.9)',
                    color: 'error.main',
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
              <Typography color="white" sx={{ fontWeight: 700 }}>Fraud Detection</Typography>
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
                title="Active Alerts"
                value={aiStats.totalAlerts}
                change={8.3}
                icon={<CrisisAlertIcon sx={{ fontSize: 28, color: '#ef4444' }} />}
                color="#ef4444"
                subtitle={`${aiStats.criticalAlerts} critical`}
                trend={8.3}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Prevented Loss"
                value={`${formatCurrency(aiStats.preventedLoss)}`}
                change={15.2}
                icon={<SecurityIcon sx={{ fontSize: 28, color: '#10b981' }} />}
                color="#10b981"
                subtitle="Total savings"
                trend={15.2}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Detection Rate"
                value={`${aiStats.detectionRate}%`}
                change={2.1}
                icon={<PsychologyAltIcon sx={{ fontSize: 28, color: '#7c3aed' }} />}
                color="#7c3aed"
                subtitle={`${aiStats.falsePositiveRate}% false positives`}
                trend={2.1}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Avg Response"
                value={`${aiStats.avgResponseTime}m`}
                change={-12.5}
                icon={<SpeedIcon sx={{ fontSize: 28, color: '#f59e0b' }} />}
                color="#f59e0b"
                subtitle="Time to resolution"
                trend={-12.5}
              />
            </Grid>
          </Grid>
        </FadeIn>

        {/* AI Status Alert */}
        <FadeIn delay={250}>
          <Alert 
            severity={aiModelActive ? "success" : "warning"}
            icon={aiModelActive ? <AutoFixHighIcon /> : <WarningIcon />}
            sx={{ 
              mb: 4,
              borderRadius: 2,
              border: `1px solid ${aiModelActive ? alpha('#10b981', 0.2) : alpha('#f59e0b', 0.2)}`,
              bgcolor: aiModelActive ? alpha('#10b981', 0.05) : alpha('#f59e0b', 0.05),
            }}
          >
            <AlertTitle sx={{ fontWeight: 600 }}>
              AI Fraud Detection {aiModelActive ? "Active" : "Paused"}
            </AlertTitle>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
              <Typography variant="body2">
                {aiModelActive 
                  ? "AI is actively analyzing transactions for fraud patterns in real-time."
                  : "AI monitoring is paused. No new fraud alerts will be generated."}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Switch
                  checked={aiModelActive}
                  onChange={toggleAiModel}
                  color="primary"
                  sx={{
                    '& .MuiSwitch-track': {
                      bgcolor: aiModelActive ? alpha(theme.palette.success.main, 0.5) : '#d1d5db',
                    },
                  }}
                />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                  AI {aiModelActive ? 'ON' : 'OFF'}
                </Typography>
              </Box>
            </Box>
          </Alert>
        </FadeIn>

        {/* Filter Section (hidden for Patterns tab) */}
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
                    placeholder="Search alerts by ID, type, vendor, or user..."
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

                  {/* Severity Filters */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {filters.severities.map((severity) => (
                      <Chip
                        key={severity}
                        label={severity}
                        size="medium"
                        variant={selectedSeverities.includes(severity) ? 'filled' : 'outlined'}
                        color={severity === 'Critical' ? 'error' : 
                               severity === 'High' ? 'warning' : 
                               severity === 'Medium' ? 'primary' : 'success'}
                        onClick={() => handleSeverityFilter(severity)}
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
                        color={status === 'New' ? 'primary' : 
                               status === 'In Progress' ? 'warning' : 
                               status === 'Resolved' ? 'success' : 'default'}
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
                        bgcolor: alpha('#ef4444', 0.1),
                        '&:hover': { bgcolor: alpha('#ef4444', 0.2) }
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
                      <ListItemText primary="Pattern Types" />
                    </MenuItem>
                  </Menu>

                  {/* Clear Filters */}
                  {(searchTerm || selectedSeverities.length > 0 || selectedStatuses.length > 0) && (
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
                    color: 'error.main',
                  }
                },
                '& .MuiTabs-indicator': {
                  height: 4,
                  borderRadius: '2px 2px 0 0',
                  backgroundColor: '#ef4444',
                }
              }}
            >
              <Tab 
                icon={<CrisisAlertIcon />} 
                iconPosition="start"
                label={`All (${fraudAlerts.length})`}
              />
              <Tab 
                icon={<DangerousIcon />} 
                iconPosition="start"
                label={`Critical (${fraudAlerts.filter(a => a.severity === 'Critical').length})`}
              />
              <Tab 
                icon={<CrisisAlertIcon />} 
                iconPosition="start"
                label={`Pending (${fraudAlerts.filter(a => a.status === 'New' || a.status === 'In Progress').length})`}
              />
              <Tab 
                icon={<TrackChangesIcon />} 
                iconPosition="start"
                label="Pattern Analysis"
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
          <MenuItem onClick={() => handleViewAlert(selectedActionAlert)}>
            <ListItemIcon><VisibilityIcon fontSize="small" color="primary" /></ListItemIcon>
            <ListItemText primary="View AI Analysis" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <MenuItem onClick={() => handleAction('investigate')}>
            <ListItemIcon><RemoveRedEyeIcon fontSize="small" color="warning" /></ListItemIcon>
            <ListItemText primary="Mark as Investigating" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <MenuItem onClick={() => handleAction('resolve')}>
            <ListItemIcon><CheckCircleIcon fontSize="small" color="success" /></ListItemIcon>
            <ListItemText primary="Mark as Resolved" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => handleAction('escalate')}>
            <ListItemIcon><CheckCircleIcon fontSize="small" color="error" /></ListItemIcon>
            <ListItemText primary="Escalate Alert" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <MenuItem onClick={() => handleAction('ignore')}>
            <ListItemIcon><ErrorIcon fontSize="small" color="default" /></ListItemIcon>
            <ListItemText primary="Mark False Positive" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
        </Menu>

        {/* Fraud Alert Detail Dialog */}
        <FraudAlertDetail
          alert={selectedAlert}
          open={detailDialogOpen}
          onClose={() => setDetailDialogOpen(false)}
          onAction={handleAlertAction}
        />

        {/* No Results for table views */}
        {selectedTab !== 3 && filteredAlerts.length === 0 && (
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
                <CheckCircleIcon sx={{ fontSize: 48, color: '#10b981' }} />
              </Box>
              <Typography variant="h4" fontWeight="800" color="text.primary" gutterBottom>
                No Fraud Alerts Found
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
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  fontWeight: 700,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 32px rgba(239, 68, 68, 0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Clear All Filters
              </Button>
            </Box>
          </FadeIn>
        )}

        {/* AI Model Information */}
        <FadeIn delay={500}>
          <ModernCard gradient sx={{ mt: 4 }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ 
                    p: 1.5, 
                    bgcolor: alpha(theme.palette.error.main, 0.1),
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <BiotechIcon color="error" />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight="800">
                      Fraud Detection AI Model
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Advanced deep learning and pattern recognition
                    </Typography>
                  </Box>
                </Box>
                <Chip 
                  label={`v${aiStats.modelVersion}`}
                  size="small"
                  color="error"
                  sx={{ fontWeight: 700 }}
                />
              </Box>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" paragraph sx={{ lineHeight: 1.8 }}>
                    This advanced AI model uses deep learning and pattern recognition to identify 
                    fraud across multiple dimensions including transaction patterns, user behavior, 
                    geographic anomalies, and temporal analysis. Continuously learns from new patterns.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Chip 
                      icon={<PrecisionManufacturingIcon />} 
                      label="Deep Learning" 
                      size="small" 
                      sx={{ bgcolor: alpha('#ef4444', 0.1), color: '#ef4444', fontWeight: 600 }}
                    />
                    <Chip 
                      icon={<SmartToyIcon />} 
                      label="Pattern Recognition" 
                      size="small" 
                      sx={{ bgcolor: alpha('#3b82f6', 0.1), color: '#3b82f6', fontWeight: 600 }}
                    />
                    <Chip 
                      icon={<AutoGraphIcon />} 
                      label="Behavioral Analysis" 
                      size="small" 
                      sx={{ bgcolor: alpha('#10b981', 0.1), color: '#10b981', fontWeight: 600 }}
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
                    Last trained: {formatDate(aiStats.lastTraining)} • {aiStats.activePatterns} active patterns
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    <AccuracyBar 
                      label="Critical Detection"
                      value={98.5}
                      color="#ef4444"
                    />
                    <AccuracyBar 
                      label="Pattern Accuracy"
                      value={96.2}
                      color="#10b981"
                    />
                    <AccuracyBar 
                      label="Response Time"
                      value={92.7}
                      color="#f59e0b"
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </ModernCard>
        </FadeIn>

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
                bgcolor: 'error.main',
                color: 'white',
                borderRadius: 3,
                zIndex: 1000,
                minWidth: 400,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 16px 48px rgba(239, 68, 68, 0.4)',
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
                  {selectedRows.length} alerts selected
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  size="medium"
                  sx={{ 
                    bgcolor: 'white', 
                    color: 'error.main',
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

// Accuracy Bar Component
const AccuracyBar = ({ label, value, color }) => (
  <Box>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
      <Typography variant="body2" sx={{ minWidth: 140, fontWeight: 600 }}>
        {label}
      </Typography>
      <Typography variant="caption" fontWeight="800" color={color}>
        {value}%
      </Typography>
    </Box>
    <Box sx={{ position: 'relative', height: 8, bgcolor: alpha(color, 0.1), borderRadius: 4, overflow: 'hidden' }}>
      <Box 
        sx={{ 
          width: `${value}%`, 
          height: '100%', 
          bgcolor: color,
          borderRadius: 4,
          transition: 'width 1s ease-in-out',
          boxShadow: `0 2px 8px ${alpha(color, 0.3)}`,
        }} 
      />
    </Box>
  </Box>
);

export default FraudDetection;
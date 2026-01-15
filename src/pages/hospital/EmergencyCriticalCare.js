// File: src/screens/DuplicateDetection.jsx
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
  Container,
  Grid,
  Breadcrumbs,
  Link,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  TableFooter,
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
  ContentCopy as ContentCopyIcon,
  Merge as MergeIcon,
  HighlightOff as HighlightOffIcon,
  Assessment as AssessmentIcon,
  Speed as SpeedIcon,
  Psychology as PsychologyIcon,
  AutoFixHigh as AutoFixHighIcon,
  Analytics as AnalyticsIcon,
  ArrowForward as ArrowForwardIcon,
  ExpandMore as ExpandMoreIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Pending as PendingIcon,
  Dangerous as DangerousIcon,
  DoneAll as DoneAllIcon,
  RemoveCircle as RemoveCircleIcon,
  AddCircle as AddCircleIcon,
  Difference as DifferenceIcon,
  Timeline,
  Insights,
  GppGood,
  ReportGmailerrorred,
  Dashboard as DashboardIcon,
  RocketLaunch as RocketLaunchIcon,
  AutoGraph as AutoGraphIcon,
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
  MoneyOff as MoneyOffIcon,
  Savings as SavingsIcon,
  Receipt as ReceiptIcon,
  AccountTree as AccountTreeIcon,
  DatasetLinked as DatasetLinkedIcon,
  Pattern as PatternIcon,
  Science as ScienceIcon,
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
  ComposedChart,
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

// Modern Card Component with glass effect
const ModernCard = ({ children, sx, hover = true, gradient = false, accent = false, ...props }) => (
  <Card
    sx={{
      borderRadius: 3,
      background: gradient 
        ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)'
        : 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(20px)',
      border: '1px solid',
      borderColor: 'rgba(255, 255, 255, 0.3)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      overflow: 'hidden',
      position: 'relative',
      '&::before': accent ? {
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
        {theme.direction === 'rtl' ? <ArrowForwardIcon /> : <ArrowForwardIcon />}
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
        {theme.direction === 'rtl' ? <ArrowForwardIcon /> : <ArrowForwardIcon />}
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
        {theme.direction === 'rtl' ? <ArrowForwardIcon /> : <ArrowForwardIcon />}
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
        {theme.direction === 'rtl' ? <ArrowForwardIcon /> : <ArrowForwardIcon />}
      </IconButton>
    </Box>
  );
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
    <ModernCard accent>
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
                fontSize: 14,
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
                fontSize: 12,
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
                <ArrowForwardIcon sx={{ fontSize: 16, color: '#64748b' }} />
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
                  fontSize: 12,
                  display: 'block',
                }}
              >
                {change > 0 ? '+' : ''}{change}%
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontSize: 12,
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

// Similarity Score Component with enhanced design
const SimilarityScoreIndicator = ({ score, confidence, size = 'medium' }) => {
  const color = (() => {
    if (score >= 90) return '#ef4444';
    if (score >= 75) return '#f59e0b';
    if (score >= 60) return '#3b82f6';
    return '#10b981';
  })();
  
  const sizeMap = {
    small: { diameter: 32, fontSize: '0.75rem' },
    medium: { diameter: 48, fontSize: '1rem' },
    large: { diameter: 64, fontSize: '1.25rem' },
  };
  
  const { diameter, fontSize } = sizeMap[size];

  return (
    <Tooltip title={`Similarity: ${score}% | AI Confidence: ${confidence}%`}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <Box sx={{ position: 'relative' }}>
          <CircularProgress
            variant="determinate"
            value={100}
            size={diameter}
            thickness={4}
            sx={{ 
              color: alpha('#e5e7eb', 0.5),
              position: 'absolute',
            }}
          />
          <CircularProgress
            variant="determinate"
            value={score}
            size={diameter}
            thickness={4}
            sx={{ 
              color,
              animation: 'progressAnimation 1s ease-in-out',
              '@keyframes progressAnimation': {
                '0%': { strokeDasharray: '0 100' },
              }
            }}
          />
        </Box>
        <Box
          sx={{
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          <Typography 
            sx={{ 
              fontSize,
              fontWeight: 800,
              color,
              lineHeight: 1,
            }}
          >
            {score}%
          </Typography>
          <Typography 
            variant="caption" 
            sx={{ 
              color: 'text.secondary',
              fontWeight: 600,
              mt: 0.5,
            }}
          >
            {confidence}% conf
          </Typography>
        </Box>
      </Box>
    </Tooltip>
  );
};

// Transaction Comparison Card Component
const TransactionComparisonCard = ({ 
  duplicate, 
  isSelected, 
  onSelect, 
  onViewAnalysis,
  onActionMenuOpen,
  sortConfig 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { transaction1, transaction2, similarity, status, riskLevel, detectedAt } = duplicate;

  if (isMobile) {
    return (
      <ModernCard sx={{ mb: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Chip
                  label={status}
                  size="small"
                  sx={{
                    bgcolor: alpha(getStatusColor(status), 0.1),
                    color: getStatusColor(status),
                    fontWeight: 700,
                  }}
                />
                <Chip
                  label={riskLevel}
                  size="small"
                  variant="outlined"
                  sx={{
                    fontWeight: 700,
                    color: getRiskColor(riskLevel),
                    borderColor: getRiskColor(riskLevel),
                  }}
                />
              </Box>
              <Typography variant="body1" fontWeight="700" gutterBottom>
                {transaction1.vendor} ↔ {transaction2.vendor}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block">
                {duplicate.id} • {similarity.duplicateType}
              </Typography>
            </Box>
            <SimilarityScoreIndicator score={similarity.score} confidence={similarity.confidence} size="small" />
          </Box>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" fontWeight="800" color="primary">
              {formatCurrency(transaction1.amount)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Potential duplicate: {formatCurrency(transaction2.amount)}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="caption" color="text.secondary" display="block">
                Invoice: {transaction1.invoiceId}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block">
                Detected: {formatTimeAgo(detectedAt)}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<VisibilityIcon />}
              onClick={() => onViewAnalysis(duplicate)}
              sx={{ flex: 1, borderRadius: 2 }}
            >
              View Analysis
            </Button>
            <IconButton 
              size="small"
              onClick={(e) => onActionMenuOpen(e, duplicate)}
              sx={{
                bgcolor: 'rgba(0, 0, 0, 0.04)',
                borderRadius: 2,
              }}
            >
              <MoreVertIcon />
            </IconButton>
          </Box>
        </CardContent>
      </ModernCard>
    );
  }

  return (
    <ModernCard sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Checkbox
              checked={isSelected}
              onChange={() => onSelect(duplicate.id)}
              color="primary"
              size="small"
            />
            <Box>
              <Typography variant="subtitle1" fontWeight="700">
                {duplicate.id}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Detected {formatTimeAgo(detectedAt)}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <SimilarityScoreIndicator score={similarity.score} confidence={similarity.confidence} />
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <Chip
                label={status}
                size="small"
                sx={{
                  bgcolor: alpha(getStatusColor(status), 0.1),
                  color: getStatusColor(status),
                  fontWeight: 700,
                  mb: 0.5,
                }}
              />
              <Chip
                label={`${similarity.duplicateType}`}
                size="small"
                variant="outlined"
                sx={{
                  fontWeight: 600,
                  color: getRiskColor(riskLevel),
                  borderColor: getRiskColor(riskLevel),
                }}
              />
            </Box>
          </Box>
        </Box>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Original Transaction */}
          <Grid item xs={12} md={5}>
            <Box sx={{ 
              p: 2.5, 
              bgcolor: alpha('#3b82f6', 0.03),
              borderRadius: 2,
              border: `1px solid ${alpha('#3b82f6', 0.1)}`,
              height: '100%',
            }}>
              <Typography variant="caption" fontWeight="700" color="text.secondary" gutterBottom sx={{ textTransform: 'uppercase' }}>
                Original Transaction
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar sx={{ 
                  bgcolor: alpha('#3b82f6', 0.1), 
                  color: '#3b82f6',
                  width: 40, 
                  height: 40,
                  fontWeight: 700,
                }}>
                  {transaction1.vendor.charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle2" fontWeight="700">
                    {transaction1.vendor}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {transaction1.id}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Amount
                  </Typography>
                  <Typography variant="h6" fontWeight="800" color="primary.main">
                    {formatCurrency(transaction1.amount)}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="caption" color="text.secondary">
                    Date
                  </Typography>
                  <Typography variant="body2" fontWeight="600">
                    {formatDate(transaction1.date)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Comparison Icon */}
          <Grid item xs={12} md={2}>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              height: '100%',
            }}>
              <Box sx={{ 
                position: 'relative',
                width: 56,
                height: 56,
                borderRadius: '50%',
                bgcolor: alpha('#ef4444', 0.1),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `2px solid ${alpha('#ef4444', 0.2)}`,
                boxShadow: `0 4px 12px ${alpha('#ef4444', 0.15)}`,
              }}>
                <CompareIcon sx={{ color: '#ef4444', fontSize: 24 }} />
                <Box sx={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  bgcolor: '#ef4444',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}>
                  !
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Potential Duplicate */}
          <Grid item xs={12} md={5}>
            <Box sx={{ 
              p: 2.5, 
              bgcolor: alpha('#ef4444', 0.03),
              borderRadius: 2,
              border: `1px solid ${alpha('#ef4444', 0.1)}`,
              height: '100%',
            }}>
              <Typography variant="caption" fontWeight="700" color="text.secondary" gutterBottom sx={{ textTransform: 'uppercase' }}>
                Potential Duplicate
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar sx={{ 
                  bgcolor: alpha('#ef4444', 0.1), 
                  color: '#ef4444',
                  width: 40, 
                  height: 40,
                  fontWeight: 700,
                }}>
                  {transaction2.vendor.charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle2" fontWeight="700">
                    {transaction2.vendor}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {transaction2.id}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Amount
                  </Typography>
                  <Typography variant="h6" fontWeight="800" color="error.main">
                    {formatCurrency(transaction2.amount)}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="caption" color="text.secondary">
                    Date
                  </Typography>
                  <Typography variant="body2" fontWeight="600">
                    {formatDate(transaction2.date)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'flex-end', 
          gap: 2,
          pt: 2,
          borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        }}>
          <Button
            variant="outlined"
            size="medium"
            startIcon={<VisibilityIcon />}
            onClick={() => onViewAnalysis(duplicate)}
            sx={{ 
              borderRadius: 2,
              px: 3,
              fontWeight: 700,
            }}
          >
            Detailed Analysis
          </Button>
          <Button
            variant="contained"
            size="medium"
            color="error"
            startIcon={<BlockIcon />}
            sx={{ 
              borderRadius: 2,
              px: 3,
              fontWeight: 700,
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 24px rgba(239, 68, 68, 0.3)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Confirm Duplicate
          </Button>
        </Box>
      </CardContent>
    </ModernCard>
  );
};

// AI Analysis Detail Component
const AIAnalysisDetail = ({ duplicate, open, onClose }) => {
  if (!duplicate) return null;

  const { transaction1, transaction2, similarity, aiModel } = duplicate;

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="lg" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          background: 'rgba(255, 255, 255, 0.98)',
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
              <CompareIcon sx={{ fontSize: 28, color: 'white' }} />
            </Box>
            <Box>
              <Typography variant="h4" fontWeight="800">
                Duplicate Payment Analysis
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Detailed AI analysis of potential duplicate payment
              </Typography>
            </Box>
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
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 4 }}>
        <Stack spacing={4}>
          {/* Similarity Overview */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Similarity Analysis
              </Typography>
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} md={3} sx={{ textAlign: 'center' }}>
                  <SimilarityScoreIndicator score={similarity.score} confidence={similarity.confidence} size="large" />
                  <Typography variant="caption" fontWeight="700" sx={{ mt: 2, display: 'block' }}>
                    Overall Match
                  </Typography>
                </Grid>
                <Grid item xs={12} md={9}>
                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h3" fontWeight="800" color={transaction1.invoiceId === transaction2.invoiceId ? '#ef4444' : '#10b981'}>
                          {transaction1.invoiceId === transaction2.invoiceId ? '100%' : '0%'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">Invoice Match</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h3" fontWeight="800" color="#f59e0b">
                          {Math.abs(transaction1.amount - transaction2.amount) / transaction1.amount < 0.05 ? '95%' : '85%'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">Amount Match</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h3" fontWeight="800" color="#3b82f6">
                          {transaction1.vendor === transaction2.vendor ? '100%' : '0%'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">Vendor Match</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h3" fontWeight="800" color="#8b5cf6">
                          {Math.abs(new Date(transaction1.date) - new Date(transaction2.date)) < 7 * 24 * 60 * 60 * 1000 ? '90%' : '60%'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">Date Proximity</Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </CardContent>
          </ModernCard>

          {/* Transaction Comparison */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Transaction Comparison
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                      <TableCell sx={{ fontWeight: 800 }}>Field</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 800 }}>Transaction A</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 800 }}>Transaction B</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 800 }}>Match</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 800 }}>Weight</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[
                      { field: 'Invoice ID', value1: transaction1.invoiceId, value2: transaction2.invoiceId, weight: 25 },
                      { field: 'Amount', value1: formatCurrency(transaction1.amount), value2: formatCurrency(transaction2.amount), weight: 20 },
                      { field: 'Vendor', value1: transaction1.vendor, value2: transaction2.vendor, weight: 15 },
                      { field: 'Date', value1: formatDate(transaction1.date), value2: formatDate(transaction2.date), weight: 15 },
                      { field: 'Payment Method', value1: transaction1.paymentMethod, value2: transaction2.paymentMethod, weight: 10 },
                      { field: 'Category', value1: transaction1.category, value2: transaction2.category, weight: 10 },
                      { field: 'User', value1: transaction1.user, value2: transaction2.user, weight: 5 },
                    ].map((row, index) => (
                      <TableRow key={index}>
                        <TableCell sx={{ fontWeight: 600 }}>{row.field}</TableCell>
                        <TableCell align="center">{row.value1}</TableCell>
                        <TableCell align="center">{row.value2}</TableCell>
                        <TableCell align="center">
                          <Chip
                            label={row.value1 === row.value2 ? 'Match' : 'No Match'}
                            size="small"
                            sx={{
                              bgcolor: row.value1 === row.value2 ? alpha('#10b981', 0.1) : alpha('#ef4444', 0.1),
                              color: row.value1 === row.value2 ? '#10b981' : '#ef4444',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Typography variant="body2" fontWeight="700">
                            {row.weight}%
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </ModernCard>

          {/* AI Model Insights */}
          <ModernCard hover={false}>
            <CardContent>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                AI Model Insights
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 3, bgcolor: alpha('#3b82f6', 0.05), borderRadius: 2 }}>
                    <Typography variant="subtitle2" fontWeight="700" color="text.secondary" gutterBottom>
                      Pattern Recognition
                    </Typography>
                    <Typography variant="body1" paragraph>
                      The AI detected this as a {similarity.duplicateType.toLowerCase()} pattern. 
                      This is based on historical data showing similar patterns of duplicate payments.
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                      <PsychologyIcon color="primary" />
                      <Typography variant="body2" fontWeight="600">
                        Model Confidence: {similarity.confidence}%
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 3, bgcolor: alpha('#f59e0b', 0.05), borderRadius: 2 }}>
                    <Typography variant="subtitle2" fontWeight="700" color="text.secondary" gutterBottom>
                      Risk Assessment
                    </Typography>
                    <Typography variant="body1" paragraph>
                      Based on the similarity score and historical patterns, this detection has a 
                      {similarity.score >= 90 ? ' high' : similarity.score >= 75 ? ' medium' : ' low'} 
                      probability of being an actual duplicate payment.
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                      <WarningIcon sx={{ color: '#f59e0b' }} />
                      <Typography variant="body2" fontWeight="600">
                        Risk Level: {duplicate.riskLevel}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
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
          color="error"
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
          Confirm as Duplicate
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// Chart Components
const DetectionPatternsChart = ({ data }) => (
  <ModernCard gradient>
    <CardContent sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <PatternIcon /> Detection Patterns
      </Typography>
      <Box sx={{ height: 300, mt: 2 }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="pattern" 
              stroke="#64748b"
              angle={-45}
              textAnchor="end"
              height={80}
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
            />
            <Bar 
              dataKey="count" 
              name="Detections" 
              fill="#3b82f6" 
              radius={[4, 4, 0, 0]}
            />
            <Line 
              type="monotone" 
              dataKey="accuracy" 
              name="Accuracy %" 
              stroke="#ef4444" 
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </Box>
    </CardContent>
  </ModernCard>
);

// Confidence Slider Component
const ConfidenceSlider = ({ value, onChange, disabled = false }) => {
  const theme = useTheme();
  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="subtitle2" fontWeight="700" color="text.secondary">
          AI Confidence Threshold
        </Typography>
        <Box sx={{ 
          bgcolor: alpha(theme.palette.primary.main, 0.1),
          px: 2,
          py: 0.75,
          borderRadius: 2,
          minWidth: 64,
          textAlign: 'center'
        }}>
          <Typography variant="subtitle2" fontWeight="800" color="primary.main">
            {value}%
          </Typography>
        </Box>
      </Box>
      <Slider
        value={value}
        onChange={(e, newValue) => onChange(newValue)}
        disabled={disabled}
        min={50}
        max={100}
        step={5}
        marks={[
          { value: 50, label: '50%' },
          { value: 75, label: '75%' },
          { value: 90, label: '90%' },
          { value: 100, label: '100%' },
        ]}
        sx={{
          color: 'primary.main',
          height: 8,
          '& .MuiSlider-track': {
            border: 'none',
            background: 'linear-gradient(90deg, #10b981 0%, #f59e0b 50%, #ef4444 100%)',
          },
          '& .MuiSlider-rail': {
            opacity: 0.3,
            backgroundColor: '#bfdbfe',
          },
          '& .MuiSlider-mark': {
            backgroundColor: '#bfdbfe',
            height: 8,
            width: 2,
            '&.MuiSlider-markActive': {
              opacity: 1,
              backgroundColor: 'currentColor',
            },
          },
          '& .MuiSlider-markLabel': {
            fontSize: '0.75rem',
            color: 'text.secondary',
            marginTop: 1,
            fontWeight: 600,
          },
          '& .MuiSlider-thumb': {
            height: 24,
            width: 24,
            backgroundColor: '#fff',
            border: '2px solid currentColor',
            boxShadow: '0 4px 8px rgba(59, 130, 246, 0.3)',
            '&:hover, &.Mui-focusVisible': {
              boxShadow: '0 0 0 8px rgba(59, 130, 246, 0.16)',
            },
            '&::before': {
              display: 'none',
            },
          },
        }}
      />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
        <Typography variant="caption" color="text.secondary" fontWeight="600">
          More Alerts
        </Typography>
        <Typography variant="caption" color="text.secondary" fontWeight="600">
          Higher Accuracy
        </Typography>
      </Box>
    </Box>
  );
};

// Helper functions
const getRiskColor = (level) => {
  switch (level) {
    case 'High': return '#ef4444';
    case 'Medium': return '#f59e0b';
    case 'Low': return '#10b981';
    default: return '#64748b';
  }
};

const getStatusColor = (status) => {
  switch (status) {
    case 'Confirmed': return '#ef4444';
    case 'Pending Review': return '#f59e0b';
    case 'New Detection': return '#3b82f6';
    case 'False Positive': return '#10b981';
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

// Initialize duplicate detection data in localStorage
const initializeDuplicateDetectionData = () => {
  const savedData = localStorage.getItem('aiDuplicateDetectionData');
  const oneHourAgo = Date.now() - 3600000;
  const lastUpdated = localStorage.getItem('duplicateDetectionLastUpdated');

  if (savedData && lastUpdated && parseInt(lastUpdated) > oneHourAgo) {
    return JSON.parse(savedData);
  }

  // Generate mock duplicate pairs
  const generateDuplicatePair = (baseIndex) => {
    const vendors = [
      'Amazon Web Services', 'Microsoft Azure', 'Google Cloud Platform', 
      'Salesforce', 'Adobe Creative Cloud', 'Zoom Enterprise', 'Slack Pro',
      'Atlassian Cloud', 'Twilio API', 'Stripe Payments'
    ];
    
    const categories = [
      'Cloud Computing', 'Software Licenses', 'Marketing Services', 
      'Consulting Fees', 'API Services', 'Subscription Services'
    ];
    
    const vendor = vendors[Math.floor(Math.random() * vendors.length)];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const amount = parseFloat((Math.random() * 15000 + 1000).toFixed(2));
    const date = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
    const invoiceNumber = `INV-${20000 + baseIndex * 2}`;
    
    // Generate two similar transactions with slight variations
    const transaction1 = {
      id: `TXN-${10000 + baseIndex * 2}`,
      invoiceId: invoiceNumber,
      vendor,
      amount,
      date: date.toISOString(),
      status: 'Completed',
      category,
      paymentMethod: ['Credit Card', 'Bank Transfer'][Math.floor(Math.random() * 2)],
      location: ['US-East', 'US-West', 'EU-Central'][Math.floor(Math.random() * 3)],
      device: ['Desktop Web', 'API Integration'][Math.floor(Math.random() * 2)],
      user: ['John Smith', 'Emma Wilson'][Math.floor(Math.random() * 2)],
      department: ['Engineering', 'Finance'][Math.floor(Math.random() * 2)],
      description: `Payment for ${vendor.toLowerCase()} services`,
    };
    
    // Second transaction with slight variations (simulating potential duplicate)
    const transaction2 = {
      ...transaction1,
      id: `TXN-${10001 + baseIndex * 2}`,
      date: new Date(date.getTime() + Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString(),
      amount: Math.random() > 0.7 ? amount * 1.05 : amount, // 5% variation sometimes
      paymentMethod: transaction1.paymentMethod === 'Credit Card' ? 'Bank Transfer' : 'Credit Card',
      user: transaction1.user === 'John Smith' ? 'Emma Wilson' : 'John Smith',
      description: transaction1.description + ' (duplicate)',
    };
    
    // Calculate similarity scores
    const calculateSimilarity = (t1, t2) => {
      let score = 0;
      let matches = 0;
      let totalCriteria = 7;
      
      if (t1.invoiceId === t2.invoiceId) { score += 25; matches++; }
      if (Math.abs(t1.amount - t2.amount) / t1.amount < 0.1) { score += 20; matches++; }
      if (t1.vendor === t2.vendor) { score += 15; matches++; }
      if (Math.abs(new Date(t1.date) - new Date(t2.date)) < 7 * 24 * 60 * 60 * 1000) { score += 15; matches++; }
      if (t1.category === t2.category) { score += 10; matches++; }
      if (t1.paymentMethod === t2.paymentMethod) { score += 10; matches++; }
      if (t1.user === t2.user) { score += 5; matches++; }
      
      return {
        score: Math.min(100, score),
        matches,
        confidence: Math.floor(Math.random() * 20) + 80, // AI confidence
        duplicateType: invoiceNumber === t2.invoiceId ? 'Exact Invoice' : 
                      Math.abs(t1.amount - t2.amount) / t1.amount < 0.05 ? 'Amount Match' : 'Pattern Match'
      };
    };
    
    const similarity = calculateSimilarity(transaction1, transaction2);
    
    return {
      id: `DUP-${3000 + baseIndex}`,
      transaction1,
      transaction2,
      similarity,
      status: Math.random() > 0.7 ? 'Confirmed' : 
              Math.random() > 0.5 ? 'Pending Review' : 'New Detection',
      detectedAt: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      aiModel: 'v2.1.0',
      riskLevel: similarity.score >= 90 ? 'High' : 
                 similarity.score >= 75 ? 'Medium' : 'Low',
      actionsTaken: [],
      notes: similarity.score >= 90 ? 'High probability of duplicate payment' : 
             'Review recommended based on pattern matching',
    };
  };

  // Generate 25 duplicate pairs
  const duplicatePairs = Array.from({ length: 25 }, (_, i) => generateDuplicatePair(i));

  // Generate AI model statistics
  const aiStats = {
    totalScanned: Math.floor(Math.random() * 10000) + 5000,
    duplicatesPrevented: duplicatePairs.filter(d => d.status === 'Confirmed').length * 250,
    falsePositives: Math.floor(Math.random() * 10),
    accuracyRate: 96.7,
    avgProcessingTime: 1.2,
    modelVersion: 'DuplicateDetect-v2.1.0',
    lastTraining: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    learningIterations: 2451,
  };

  // Generate detection patterns
  const detectionPatterns = [
    { pattern: 'Same Invoice Number', count: 8, accuracy: 99.8 },
    { pattern: 'Same Amount & Vendor', count: 5, accuracy: 94.2 },
    { pattern: 'Similar Date Range', count: 10, accuracy: 87.5 },
    { pattern: 'Pattern Anomaly', count: 3, accuracy: 82.1 },
  ];

  const data = {
    duplicatePairs,
    aiStats,
    detectionPatterns,
    filters: {
      confidenceLevel: 80,
      riskLevels: ['Low', 'Medium', 'High'],
      statuses: ['New Detection', 'Pending Review', 'Confirmed', 'False Positive'],
      dateRange: '30d',
    },
    lastUpdated: new Date().toISOString(),
  };

  localStorage.setItem('aiDuplicateDetectionData', JSON.stringify(data));
  localStorage.setItem('duplicateDetectionLastUpdated', Date.now().toString());
  
  return data;
};

// Main Duplicate Detection Component
const DuplicateDetection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [duplicateData, setDuplicateData] = useState({
    duplicatePairs: [],
    aiStats: {},
    detectionPatterns: [],
    filters: {}
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRiskLevels, setSelectedRiskLevels] = useState([]);
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [confidenceThreshold, setConfidenceThreshold] = useState(80);
  const [selectedDuplicate, setSelectedDuplicate] = useState(null);
  const [analysisDialogOpen, setAnalysisDialogOpen] = useState(false);
  const [aiModelActive, setAiModelActive] = useState(true);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [selectedActionDuplicate, setSelectedActionDuplicate] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    loadDuplicateData();
  }, []);

  const loadDuplicateData = () => {
    setIsLoading(true);
    setTimeout(() => {
      const data = initializeDuplicateDetectionData();
      setDuplicateData(data);
      setIsLoading(false);
    }, 1000);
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

  const handleViewAnalysis = (duplicate) => {
    setSelectedDuplicate(duplicate);
    setAnalysisDialogOpen(true);
  };

  const handleActionMenuOpen = (event, duplicate) => {
    event.stopPropagation();
    setSelectedActionDuplicate(duplicate);
    setActionMenuAnchor(event.currentTarget);
  };

  const handleActionMenuClose = () => {
    setActionMenuAnchor(null);
    setSelectedActionDuplicate(null);
  };

  const handleDuplicateAction = (duplicateId, action, notes) => {
    const updatedDuplicates = duplicateData.duplicatePairs.map(dup => {
      if (dup.id === duplicateId) {
        return {
          ...dup,
          status: action === 'confirm' ? 'Confirmed' : 
                  action === 'false_positive' ? 'False Positive' : 'Pending Review',
          actionsTaken: [...dup.actionsTaken, { action, timestamp: new Date().toISOString(), notes }],
        };
      }
      return dup;
    });

    const updatedData = {
      ...duplicateData,
      duplicatePairs: updatedDuplicates,
      aiStats: {
        ...duplicateData.aiStats,
        duplicatesPrevented: updatedDuplicates.filter(d => d.status === 'Confirmed').length * 250,
      }
    };

    setDuplicateData(updatedData);
    localStorage.setItem('aiDuplicateDetectionData', JSON.stringify(updatedData));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedRiskLevels([]);
    setSelectedStatuses([]);
    setConfidenceThreshold(80);
    setSelectedRows([]);
    setPage(0);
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

  const handleSelectAllRows = (event) => {
    if (event.target.checked) {
      const newSelected = filteredDuplicates.map((n) => n.id);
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
          <CompareIcon 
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
          Loading Duplicate Detection
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Initializing AI-powered duplicate payment analysis...
        </Typography>
      </Box>
    );
  }

  const { duplicatePairs = [], aiStats = {}, detectionPatterns = [], filters = {} } = duplicateData;

  // Filter duplicates
  const filteredDuplicates = duplicatePairs.filter(duplicate => {
    const matchesSearch = 
      duplicate.transaction1.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      duplicate.transaction2.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      duplicate.transaction1.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      duplicate.transaction1.invoiceId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRiskLevel = selectedRiskLevels.length === 0 || 
      selectedRiskLevels.includes(duplicate.riskLevel);

    const matchesStatus = selectedStatuses.length === 0 || 
      selectedStatuses.includes(duplicate.status);

    const matchesConfidence = duplicate.similarity.confidence >= confidenceThreshold;

    return matchesSearch && matchesRiskLevel && matchesStatus && matchesConfidence;
  });

  // Filter by tab
  let tabFilteredDuplicates = filteredDuplicates;
  let tabTitle = "All Duplicates";
  
  switch (selectedTab) {
    case 1:
      tabFilteredDuplicates = filteredDuplicates.filter(d => d.similarity.confidence >= 90);
      tabTitle = "High Confidence Detections";
      break;
    case 2:
      tabFilteredDuplicates = filteredDuplicates.filter(d => d.status === 'Pending Review');
      tabTitle = "Pending Review";
      break;
    case 3:
      tabFilteredDuplicates = filteredDuplicates.filter(d => d.status === 'Confirmed');
      tabTitle = "Confirmed Duplicates";
      break;
    default:
      tabFilteredDuplicates = filteredDuplicates;
      tabTitle = "All Duplicate Detections";
  }

  // Pagination
  const paginatedDuplicates = tabFilteredDuplicates.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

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
          background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 50%, #f59e0b 100%)',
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
                  <ScienceIcon sx={{ fontSize: 40 }} />
                  <Typography variant="h3" fontWeight="800">
                    Duplicate Payment Detection
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600 }}>
                  AI-powered identification and prevention of duplicate invoice payments
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={() => console.log('Export duplicates')}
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
                  onClick={loadDuplicateData}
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
              <Typography color="white" sx={{ fontWeight: 700 }}>Duplicate Detection</Typography>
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
                title="Total Detected"
                value={duplicatePairs.length}
                change={12.5}
                icon={<CompareIcon sx={{ fontSize: 28, color: '#2563eb' }} />}
                color="#2563eb"
                subtitle={`${formatCurrency(duplicatePairs.reduce((sum, d) => sum + d.transaction2.amount, 0))} at risk`}
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Prevented Loss"
                value={formatCurrency(aiStats.duplicatesPrevented)}
                change={18.3}
                icon={<SavingsIcon sx={{ fontSize: 28, color: '#10b981' }} />}
                color="#10b981"
                subtitle={`${duplicatePairs.filter(d => d.status === 'Confirmed').length} blocked`}
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="AI Accuracy"
                value={`${aiStats.accuracyRate}%`}
                change={2.1}
                icon={<PsychologyIcon sx={{ fontSize: 28, color: '#7c3aed' }} />}
                color="#7c3aed"
                subtitle={`${aiStats.falsePositives} false positives`}
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Model Active"
                value={aiModelActive ? "ON" : "OFF"}
                change={0}
                icon={<AutoFixHighIcon sx={{ fontSize: 28, color: aiModelActive ? '#10b981' : '#ef4444' }} />}
                color={aiModelActive ? '#10b981' : '#ef4444'}
                subtitle="Real-time monitoring"
                trendIcon="flat"
              />
            </Grid>
          </Grid>
        </FadeIn>

        {/* AI Status Alert */}
        <FadeIn delay={300}>
          <ModernCard sx={{ mb: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
                  }}>
                    <ScienceIcon sx={{ fontSize: 24, color: 'white' }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight="800">
                      AI Detection System {aiModelActive ? "Active" : "Paused"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {aiModelActive 
                        ? "Real-time monitoring enabled. AI is actively scanning for duplicate payments."
                        : "Monitoring paused. No new duplicates will be detected."}
                    </Typography>
                  </Box>
                </Box>
                <Switch
                  checked={aiModelActive}
                  onChange={toggleAiModel}
                  color="primary"
                  sx={{
                    '& .MuiSwitch-track': {
                      bgcolor: aiModelActive ? alpha(theme.palette.primary.main, 0.5) : '#d1d5db',
                    },
                  }}
                />
              </Box>
            </CardContent>
          </ModernCard>
        </FadeIn>

        {/* Charts Section */}
        <FadeIn delay={400}>
          <Grid container spacing={4} sx={{ mb: 4 }}>
            <Grid item xs={12} lg={8}>
              <DetectionPatternsChart data={detectionPatterns} />
            </Grid>
            <Grid item xs={12} lg={4}>
              <ModernCard gradient>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <PsychologyIcon /> AI Model Stats
                  </Typography>
                  <Stack spacing={3} sx={{ mt: 2 }}>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2" fontWeight="600">Accuracy Rate</Typography>
                        <Typography variant="body2" fontWeight="800">{aiStats.accuracyRate}%</Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={aiStats.accuracyRate} 
                        sx={{ 
                          height: 8, 
                          borderRadius: 4,
                          bgcolor: alpha('#10b981', 0.1),
                          '& .MuiLinearProgress-bar': {
                            background: 'linear-gradient(90deg, #10b981 0%, #3b82f6 100%)',
                            borderRadius: 4,
                          }
                        }}
                      />
                    </Box>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2" fontWeight="600">Processing Speed</Typography>
                        <Typography variant="body2" fontWeight="800">{aiStats.avgProcessingTime}s</Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={85} 
                        sx={{ 
                          height: 8, 
                          borderRadius: 4,
                          bgcolor: alpha('#f59e0b', 0.1),
                          '& .MuiLinearProgress-bar': {
                            background: 'linear-gradient(90deg, #f59e0b 0%, #3b82f6 100%)',
                            borderRadius: 4,
                          }
                        }}
                      />
                    </Box>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2" fontWeight="600">Training Iterations</Typography>
                        <Typography variant="body2" fontWeight="800">{aiStats.learningIterations}</Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={75} 
                        sx={{ 
                          height: 8, 
                          borderRadius: 4,
                          bgcolor: alpha('#8b5cf6', 0.1),
                          '& .MuiLinearProgress-bar': {
                            background: 'linear-gradient(90deg, #8b5cf6 0%, #3b82f6 100%)',
                            borderRadius: 4,
                          }
                        }}
                      />
                    </Box>
                  </Stack>
                </CardContent>
              </ModernCard>
            </Grid>
          </Grid>
        </FadeIn>

        {/* Filter Section */}
        <FadeIn delay={500}>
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
                  placeholder="Search duplicates, vendors, invoices..."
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

                {/* Confidence Slider */}
                <Box sx={{ flex: 1, minWidth: 250 }}>
                  <ConfidenceSlider 
                    value={confidenceThreshold} 
                    onChange={setConfidenceThreshold}
                    disabled={!aiModelActive}
                  />
                </Box>

                {/* Risk Level Filters */}
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {filters.riskLevels.map((level) => (
                    <Chip
                      key={level}
                      label={level}
                      size="medium"
                      variant={selectedRiskLevels.includes(level) ? 'filled' : 'outlined'}
                      color={level === 'High' ? 'error' : 
                             level === 'Medium' ? 'warning' : 'success'}
                      onClick={() => handleRiskLevelFilter(level)}
                      clickable
                      sx={{ fontWeight: 700, borderRadius: 2 }}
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
                      color={status === 'Confirmed' ? 'error' : 
                             status === 'Pending Review' ? 'warning' : 
                             status === 'New Detection' ? 'primary' : 'success'}
                      onClick={() => handleStatusFilter(status)}
                      clickable
                      sx={{ fontWeight: 700, borderRadius: 2 }}
                    />
                  ))}
                </Box>

                {/* Clear Filters */}
                {(searchTerm || selectedRiskLevels.length > 0 || selectedStatuses.length > 0 || confidenceThreshold !== 80) && (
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

        {/* Tabs */}
        <FadeIn delay={600}>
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
                icon={<CompareIcon />} 
                iconPosition="start"
                label={`All (${filteredDuplicates.length})`}
              />
              <Tab 
                icon={<WarningIcon />} 
                iconPosition="start"
                label={`High Confidence (${filteredDuplicates.filter(d => d.similarity.confidence >= 90).length})`}
              />
              <Tab 
                icon={<PendingIcon />} 
                iconPosition="start"
                label={`Pending (${filteredDuplicates.filter(d => d.status === 'Pending Review').length})`}
              />
              <Tab 
                icon={<DoneAllIcon />} 
                iconPosition="start"
                label={`Confirmed (${filteredDuplicates.filter(d => d.status === 'Confirmed').length})`}
              />
            </Tabs>
          </Paper>
        </FadeIn>

        {/* Duplicates List */}
        <FadeIn delay={700}>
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
                        {selectedTab === 1 && 'High confidence detections requiring immediate attention'}
                        {selectedTab === 2 && 'Detections awaiting manual review'}
                        {selectedTab === 3 && 'Confirmed duplicate payments'}
                        {selectedTab === 0 && 'All potential duplicate payments detected by AI'}
                      </Typography>
                    </Box>
                    <GradientBadge>
                      {tabFilteredDuplicates.length} detections
                    </GradientBadge>
                  </Box>
                </Box>
                
                <Box sx={{ p: 2 }}>
                  {paginatedDuplicates.map((duplicate) => (
                    <TransactionComparisonCard
                      key={duplicate.id}
                      duplicate={duplicate}
                      isSelected={selectedRows.includes(duplicate.id)}
                      onSelect={handleSelectRow}
                      onActionMenuOpen={handleActionMenuOpen}
                      onViewAnalysis={handleViewAnalysis}
                    />
                  ))}
                </Box>

                {/* Pagination */}
                {tabFilteredDuplicates.length > 0 && (
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={tabFilteredDuplicates.length}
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
                )}
              </CardContent>
            </ModernCard>
          </StaggerContainer>
        </FadeIn>

        {/* No Results */}
        {tabFilteredDuplicates.length === 0 && (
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
                No Duplicates Found
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400 }}>
                {searchTerm || selectedRiskLevels.length > 0 || selectedStatuses.length > 0 || confidenceThreshold !== 80
                  ? "Try adjusting your filters or search terms"
                  : "All transactions are unique. No duplicate payments detected."}
              </Typography>
              {(searchTerm || selectedRiskLevels.length > 0 || selectedStatuses.length > 0 || confidenceThreshold !== 80) && (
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
              )}
            </Box>
          </FadeIn>
        )}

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
          <MenuItem onClick={() => handleViewAnalysis(selectedActionDuplicate)}>
            <ListItemIcon><VisibilityIcon fontSize="small" color="primary" /></ListItemIcon>
            <ListItemText primary="View AI Analysis" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <MenuItem onClick={() => handleDuplicateAction(selectedActionDuplicate.id, 'confirm', 'Confirmed via action menu')}>
            <ListItemIcon><BlockIcon fontSize="small" color="error" /></ListItemIcon>
            <ListItemText primary="Confirm Duplicate" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <MenuItem onClick={() => handleDuplicateAction(selectedActionDuplicate.id, 'false_positive', 'Marked as false positive')}>
            <ListItemIcon><CheckCircleIcon fontSize="small" color="success" /></ListItemIcon>
            <ListItemText primary="Mark as False Positive" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => console.log('Edit duplicate', selectedActionDuplicate.id)}>
            <ListItemIcon><EditIcon fontSize="small" color="info" /></ListItemIcon>
            <ListItemText primary="Edit Details" primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} />
          </MenuItem>
        </Menu>

        {/* AI Analysis Dialog */}
        <AIAnalysisDetail
          duplicate={selectedDuplicate}
          open={analysisDialogOpen}
          onClose={() => setAnalysisDialogOpen(false)}
        />

        {/* Bulk Actions Bar */}
        {selectedRows.length > 0 && (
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
                  {selectedRows.length} duplicates selected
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
                  onClick={() => {
                    selectedRows.forEach(id => {
                      handleDuplicateAction(id, 'confirm', 'Bulk confirmed');
                    });
                    setSelectedRows([]);
                  }}
                >
                  Bulk Confirm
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
                  <CloseIcon />
                </IconButton>
              </Box>
            </Paper>
          </FadeIn>
        )}
      </Container>
    </Box>
  );
};

export default DuplicateDetection;
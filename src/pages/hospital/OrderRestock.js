// File: src/screens/PaymentReview.jsx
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
  TableFooter,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Container,
  Grid,
  Breadcrumbs,
  Link,
  List,
  ListItem,
  ListItemAvatar,
  ListItemSecondaryAction,
  CardActions,
  CardHeader,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  useScrollTrigger,
  Zoom,
  Fab,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Rating,
  Skeleton,
  Snackbar,
  Backdrop,
  Drawer,
  AppBar,
  Toolbar,
  InputBase,
  AvatarGroup,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Download as DownloadIcon,
  MoreVert as MoreVertIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Payment as PaymentIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Info as InfoIcon,
  Flag as FlagIcon,
  Block as BlockIcon,
  Refresh as RefreshIcon,
  BarChart as BarChartIcon,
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
  ThumbUp as ThumbUpIcon,
  ThumbDown as ThumbDownIcon,
  Gavel as GavelIcon,
  Balance as BalanceIcon,
  CompareArrows as CompareArrowsIcon,
  Article as ArticleIcon,
  Description as DescriptionIcon,
  Receipt as ReceiptIcon,
  ReceiptLong as ReceiptLongIcon,
  Summarize as SummarizeIcon,
  Checklist as ChecklistIcon,
  ChecklistRtl as ChecklistRtlIcon,
  Task as TaskIcon,
  TaskAlt as TaskAltIcon,
  PendingActions as PendingActionsIcon,
  Schedule as ScheduleIcon,
  HistoryToggleOff as HistoryToggleOffIcon,
  WorkHistory as WorkHistoryIcon,
  AccountCircle as AccountCircleIcon,
  Assignment as AssignmentIcon,
  AssignmentTurnedIn as AssignmentTurnedInIcon,
  Verified as VerifiedIcon,
  VerifiedUser as VerifiedUserIcon,
  HowToReg as HowToRegIcon,
  RuleFolder as RuleFolderIcon,
  Policy as PolicyIcon,
  ManageHistory as ManageHistoryIcon,
  Update as UpdateIcon,
  Restore as RestoreIcon,
  RestorePage as RestorePageIcon,
  Undo as UndoIcon,
  Redo as RedoIcon,
  PublishedWithChanges as PublishedWithChangesIcon,
  ChangeCircle as ChangeCircleIcon,
  SwapHoriz as SwapHorizIcon,
  Difference as DifferenceIcon,
  TableChart as TableChartIcon,
  ViewSidebar as ViewSidebarIcon,
  ViewColumn as ViewColumnIcon,
  ViewWeek as ViewWeekIcon,
  ViewArray as ViewArrayIcon,
  ViewAgenda as ViewAgendaIcon,
  ViewDay as ViewDayIcon,
  ViewModule as ViewModuleIcon,
  ViewQuilt as ViewQuiltIcon,
  ViewStream as ViewStreamIcon,
  ViewList as ViewListIcon,
  Circle as CircleIcon,
  FiberManualRecord as FiberManualRecordIcon,
  Dashboard as DashboardIcon,
  RocketLaunch as RocketLaunchIcon,
  AutoAwesome as AutoAwesomeIcon,
  Workspaces as WorkspacesIcon,
  Timeline as TimelineIcon,
  FirstPage as FirstPageIcon,
  LastPage as LastPageIcon,
  KeyboardArrowLeft as KeyboardArrowLeftIcon,
  KeyboardArrowRight as KeyboardArrowRightIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ClearAll as ClearAllIcon,
  Cloud as CloudIcon,
  CloudDone as CloudDoneIcon,
  CloudUpload as CloudUploadIcon,
  CloudDownload as CloudDownloadIcon,
  SaveAlt as SaveAltIcon,
  Print as PrintIcon,
  Share as ShareIcon,
  ContentCopy as ContentCopyIcon,
  Archive as ArchiveIcon,
  Unarchive as UnarchiveIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Chat as ChatIcon,
  Forum as ForumIcon,
  Comment as CommentIcon,
  RateReview as RateReviewIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  StarHalf as StarHalfIcon,
  Grade as GradeIcon,
  NewReleases as NewReleasesIcon,
  PriorityHigh as PriorityHighIcon,
  LowPriority as LowPriorityIcon,
  AccessTime as AccessTimeIcon,
  ScheduleSend as ScheduleSendIcon,
  Timer as TimerIcon,
  HourglassEmpty as HourglassEmptyIcon,
  HourglassFull as HourglassFullIcon,
  BatteryFull as BatteryFullIcon,
  BatteryAlert as BatteryAlertIcon,
  NetworkCheck as NetworkCheckIcon,
  Wifi as WifiIcon,
  WifiOff as WifiOffIcon,
  SignalCellularAlt as SignalCellularAltIcon,
  SignalWifi4Bar as SignalWifi4BarIcon,
  Security as SecurityIcon,
  VpnKey as VpnKeyIcon,
  Https as HttpsIcon,
  LockOpen as LockOpenIcon,
  LockClock as LockClockIcon,
  AdminPanelSettings as AdminPanelSettingsIcon,
  SupervisedUserCircle as SupervisedUserCircleIcon,
  PersonAdd as PersonAddIcon,
  People as PeopleIcon,
  Person as PersonIcon,
  Group as GroupIcon,
  GroupAdd as GroupAddIcon,
  SupervisorAccount as SupervisorAccountIcon,
  AccountBox as AccountBoxIcon,
  PermIdentity as PermIdentityIcon,
  Badge as BadgeIcon,
  ContactMail as ContactMailIcon,
  Contacts as ContactsIcon,
  RecentActors as RecentActorsIcon,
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
        ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)'
        : 'rgba(255, 255, 255, 0.9)',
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

// Metric Card Component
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
                fontSize: 14,
              }}
            >
              {subtitle}
            </Typography>
          </Box>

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
                  fontSize: 14,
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

// Risk Score Indicator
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

// Review Decision Component - Enhanced
const ReviewDecision = ({ transaction, onDecision }) => {
  const [decision, setDecision] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedRisk, setSelectedRisk] = useState('');

  const handleSubmit = () => {
    if (decision && selectedRisk) {
      onDecision(transaction.id, decision, notes, selectedRisk);
    }
  };

  return (
    <ModernCard gradient>
      <CardContent sx={{ p: 4, height: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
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
            <GavelIcon sx={{ fontSize: 24, color: 'white' }} />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight="800">
              Review Decision
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Make your final decision on this transaction
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3, borderColor: 'rgba(0,0,0,0.08)' }} />

        {/* Risk Assessment */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom>
            Risk Assessment
          </Typography>
          <RadioGroup value={selectedRisk} onChange={(e) => setSelectedRisk(e.target.value)}>
            <Stack spacing={2}>
              <ModernCard hover={false} sx={{ p: 2, bgcolor: selectedRisk === 'low' ? alpha('#10b981', 0.05) : 'transparent' }}>
                <FormControlLabel
                  value="low"
                  control={<Radio color="success" />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <Box>
                        <Typography variant="body1" fontWeight="600">Low Risk</Typography>
                        <Typography variant="caption" color="text.secondary">
                          Normal transaction, minimal concerns
                        </Typography>
                      </Box>
                      <Box sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        bgcolor: alpha('#10b981', 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <CheckCircleIcon sx={{ fontSize: 16, color: '#10b981' }} />
                      </Box>
                    </Box>
                  }
                />
              </ModernCard>
              
              <ModernCard hover={false} sx={{ p: 2, bgcolor: selectedRisk === 'medium' ? alpha('#f59e0b', 0.05) : 'transparent' }}>
                <FormControlLabel
                  value="medium"
                  control={<Radio color="warning" />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <Box>
                        <Typography variant="body1" fontWeight="600">Medium Risk</Typography>
                        <Typography variant="caption" color="text.secondary">
                          Some concerns, requires monitoring
                        </Typography>
                      </Box>
                      <Box sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        bgcolor: alpha('#f59e0b', 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <WarningIcon sx={{ fontSize: 16, color: '#f59e0b' }} />
                      </Box>
                    </Box>
                  }
                />
              </ModernCard>
              
              <ModernCard hover={false} sx={{ p: 2, bgcolor: selectedRisk === 'high' ? alpha('#ef4444', 0.05) : 'transparent' }}>
                <FormControlLabel
                  value="high"
                  control={<Radio color="error" />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <Box>
                        <Typography variant="body1" fontWeight="600">High Risk</Typography>
                        <Typography variant="caption" color="text.secondary">
                          Significant concerns, immediate attention needed
                        </Typography>
                      </Box>
                      <Box sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        bgcolor: alpha('#ef4444', 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <DangerousIcon sx={{ fontSize: 16, color: '#ef4444' }} />
                      </Box>
                    </Box>
                  }
                />
              </ModernCard>
            </Stack>
          </RadioGroup>
        </Box>

        {/* Decision Options */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom>
            Final Decision
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant={decision === 'approve' ? 'contained' : 'outlined'}
                color="success"
                onClick={() => setDecision('approve')}
                startIcon={<ThumbUpIcon />}
                sx={{ 
                  height: 56,
                  borderRadius: 3,
                  fontWeight: 700,
                  borderWidth: 2,
                }}
              >
                Approve
              </Button>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant={decision === 'flag' ? 'contained' : 'outlined'}
                color="warning"
                onClick={() => setDecision('flag')}
                startIcon={<FlagIcon />}
                sx={{ 
                  height: 56,
                  borderRadius: 3,
                  fontWeight: 700,
                  borderWidth: 2,
                }}
              >
                Flag
              </Button>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant={decision === 'block' ? 'contained' : 'outlined'}
                color="error"
                onClick={() => setDecision('block')}
                startIcon={<BlockIcon />}
                sx={{ 
                  height: 56,
                  borderRadius: 3,
                  fontWeight: 700,
                  borderWidth: 2,
                }}
              >
                Block
              </Button>
            </Grid>
          </Grid>
        </Box>

        {/* Review Notes */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom>
            Review Notes
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            placeholder="Add detailed notes about your decision, concerns, or findings..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                borderWidth: 2,
                '&:hover': {
                  borderColor: 'primary.main',
                },
              },
            }}
          />
        </Box>

        {/* Submit Button */}
        <Button
          fullWidth
          variant="contained"
          onClick={handleSubmit}
          disabled={!decision || !selectedRisk}
          color={decision === 'approve' ? 'success' : decision === 'flag' ? 'warning' : 'error'}
          size="large"
          startIcon={<AssignmentTurnedInIcon />}
          sx={{ 
            height: 56,
            borderRadius: 3,
            background: decision === 'approve' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' :
                       decision === 'flag' ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' :
                       decision === 'block' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' :
                       'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            fontWeight: 700,
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: decision === 'approve' ? '0 12px 32px rgba(16, 185, 129, 0.4)' :
                         decision === 'flag' ? '0 12px 32px rgba(245, 158, 11, 0.4)' :
                         decision === 'block' ? '0 12px 32px rgba(239, 68, 68, 0.4)' :
                         '0 12px 32px rgba(59, 130, 246, 0.4)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          Submit Decision
        </Button>

        {/* Quick Actions */}
        <Divider sx={{ my: 4, borderColor: 'rgba(0,0,0,0.08)' }}>
          <Typography variant="caption" color="text.secondary" fontWeight="600">
            QUICK ACTIONS
          </Typography>
        </Divider>

        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<ScheduleIcon />}
            onClick={() => {
              setDecision('flag');
              setSelectedRisk('medium');
              setNotes('Needs additional verification before approval');
            }}
            sx={{ borderRadius: 3, fontWeight: 600 }}
          >
            Request More Info
          </Button>
          <Button
            size="small"
            variant="outlined"
            startIcon={<VerifiedIcon />}
            onClick={() => {
              setDecision('approve');
              setSelectedRisk('low');
              setNotes('All checks passed, vendor verified');
            }}
            sx={{ borderRadius: 3, fontWeight: 600 }}
          >
            Approve with Notes
          </Button>
          <Button
            size="small"
            variant="outlined"
            startIcon={<PriorityHighIcon />}
            onClick={() => {
              setDecision('block');
              setSelectedRisk('high');
              setNotes('High risk detected, immediate action required');
            }}
            sx={{ borderRadius: 3, fontWeight: 600 }}
          >
            Escalate to Manager
          </Button>
        </Stack>
      </CardContent>
    </ModernCard>
  );
};

// Historical Comparison Component - Enhanced
const HistoricalComparison = ({ transaction, historicalData }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <ModernCard gradient>
      <CardContent sx={{ p: 4, height: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Box sx={{
            width: 48,
            height: 48,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
          }}>
            <HistoryIcon sx={{ fontSize: 24, color: 'white' }} />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight="800">
              Historical Comparison
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Compare with similar historical payments
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3, borderColor: 'rgba(0,0,0,0.08)' }} />

        {/* Comparison Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6}>
            <ModernCard hover={false} sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h2" fontWeight="800" color="#3b82f6">
                  {historicalData.similarCount}
                </Typography>
                <Typography variant="caption" color="text.secondary" fontWeight="600">
                  Similar Transactions
                </Typography>
              </CardContent>
            </ModernCard>
          </Grid>
          <Grid item xs={12} sm={6}>
            <ModernCard hover={false} sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h2" fontWeight="800" color="#10b981">
                  ${historicalData.avgAmount.toLocaleString()}
                </Typography>
                <Typography variant="caption" color="text.secondary" fontWeight="600">
                  Average Amount
                </Typography>
              </CardContent>
            </ModernCard>
          </Grid>
        </Grid>

        {/* Amount Comparison Chart */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom>
            Amount Comparison
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 2 }}>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" fontWeight="600">Current</Typography>
                <Typography variant="caption" fontWeight="700" color="primary">
                  ${transaction.amount.toLocaleString()}
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={Math.min(100, (transaction.amount / historicalData.maxAmount) * 100)}
                sx={{ 
                  height: 12, 
                  borderRadius: 6,
                  bgcolor: alpha('#3b82f6', 0.1),
                  '& .MuiLinearProgress-bar': {
                    bgcolor: transaction.amount > historicalData.avgAmount * 1.5 ? '#ef4444' : 
                             transaction.amount > historicalData.avgAmount * 1.2 ? '#f59e0b' : '#10b981',
                    borderRadius: 6,
                  }
                }}
              />
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" fontWeight="600">Historical Average</Typography>
                <Typography variant="caption">
                  ${historicalData.avgAmount.toLocaleString()}
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={50}
                sx={{ 
                  height: 12, 
                  borderRadius: 6,
                  bgcolor: alpha('#3b82f6', 0.1),
                  '& .MuiLinearProgress-bar': {
                    bgcolor: '#3b82f6',
                    borderRadius: 6,
                  }
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* Expandable Historical Transactions */}
        <ModernCard hover={false}>
          <CardContent sx={{ p: 0 }}>
            <Accordion 
              expanded={expanded} 
              onChange={() => setExpanded(!expanded)}
              sx={{ 
                boxShadow: 'none',
                '&:before': { display: 'none' },
                '& .MuiAccordionSummary-root': {
                  minHeight: 64,
                  px: 3,
                }
              }}
            >
              <AccordionSummary 
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  '& .MuiAccordionSummary-content': {
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }
                }}
              >
                <Badge 
                  badgeContent={historicalData.transactions.length} 
                  color="primary"
                  sx={{
                    '& .MuiBadge-badge': {
                      fontWeight: 700,
                    }
                  }}
                >
                  <ViewListIcon />
                </Badge>
                <Typography variant="body1" fontWeight="700">
                  Similar Historical Transactions
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ p: 0 }}>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                        <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 700 }}>Amount</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>User</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {historicalData.transactions.slice(0, 5).map((tx, index) => (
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
                            <Typography variant="body2" fontWeight="600">
                              {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Typography variant="body1" fontWeight="700">
                              ${tx.amount.toLocaleString()}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={tx.status}
                              size="small"
                              sx={{
                                bgcolor: alpha(tx.status === 'Approved' ? '#10b981' : '#f59e0b', 0.1),
                                color: tx.status === 'Approved' ? '#10b981' : '#f59e0b',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <AccountCircleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2">{tx.user}</Typography>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </AccordionDetails>
            </Accordion>
          </CardContent>
        </ModernCard>
      </CardContent>
    </ModernCard>
  );
};

// Audit Trail Component - Enhanced
const AuditTrail = ({ transactionId, auditLogs }) => {
  const getActionIcon = (action) => {
    switch (action) {
      case 'Approved': return <ThumbUpIcon sx={{ fontSize: 16 }} />;
      case 'Flagged': return <FlagIcon sx={{ fontSize: 16 }} />;
      case 'Blocked': return <BlockIcon sx={{ fontSize: 16 }} />;
      default: return <InfoIcon sx={{ fontSize: 16 }} />;
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'Approved': return '#10b981';
      case 'Flagged': return '#f59e0b';
      case 'Blocked': return '#ef4444';
      default: return '#3b82f6';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Critical': return '#ef4444';
      case 'High': return '#f59e0b';
      case 'Medium': return '#3b82f6';
      case 'Low': return '#10b981';
      default: return '#64748b';
    }
  };

  return (
    <ModernCard gradient>
      <CardContent sx={{ p: 4, height: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Box sx={{
            width: 48,
            height: 48,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(236, 72, 153, 0.3)',
          }}>
            <WorkHistoryIcon sx={{ fontSize: 24, color: 'white' }} />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight="800">
              Audit Trail
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Complete history of all actions taken
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3, borderColor: 'rgba(0,0,0,0.08)' }} />

        {/* Timeline */}
        <Box sx={{ maxHeight: 400, overflow: 'auto', pr: 1 }}>
          {auditLogs.map((log, index) => (
            <Box key={index} sx={{ position: 'relative', pl: 4, pb: 3 }}>
              {/* Timeline connector */}
              {index !== auditLogs.length - 1 && (
                <Box sx={{ 
                  position: 'absolute',
                  left: 16,
                  top: 40,
                  bottom: 0,
                  width: 2,
                  bgcolor: 'rgba(0, 0, 0, 0.06)',
                }} />
              )}
              
              {/* Timeline dot */}
              <Box sx={{ 
                position: 'absolute',
                left: 0,
                top: 8,
                width: 32,
                height: 32,
                borderRadius: '50%',
                bgcolor: alpha(getActionColor(log.action), 0.1),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `2px solid ${getActionColor(log.action)}`,
                zIndex: 1,
              }}>
                {getActionIcon(log.action)}
              </Box>
              
              {/* Timeline item */}
              <ModernCard hover={false} sx={{ mb: 2 }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="subtitle1" fontWeight="700" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {log.action}
                        {log.action === 'Approved' && (
                          <CheckCircleIcon sx={{ fontSize: 16, color: '#10b981' }} />
                        )}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(log.timestamp).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: alpha('#3b82f6', 0.1) }}>
                        <AccountCircleIcon sx={{ fontSize: 20, color: '#3b82f6' }} />
                      </Avatar>
                      <Typography variant="body2" fontWeight="600">
                        {log.user}
                      </Typography>
                    </Box>
                  </Box>
                  
                  {log.notes && (
                    <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 2 }}>
                      {log.notes}
                    </Typography>
                  )}
                  
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {log.risk && (
                      <Chip
                        label={`Risk: ${log.risk}`}
                        size="small"
                        sx={{ 
                          bgcolor: alpha(getStatusColor(log.risk), 0.1),
                          color: getStatusColor(log.risk),
                          fontWeight: 700,
                        }}
                      />
                    )}
                    {log.reason && (
                      <Chip
                        label={log.reason}
                        size="small"
                        variant="outlined"
                        sx={{ fontWeight: 600 }}
                      />
                    )}
                  </Box>
                </CardContent>
              </ModernCard>
            </Box>
          ))}
        </Box>
      </CardContent>
    </ModernCard>
  );
};

// Transaction Details Component - Enhanced
const TransactionDetails = ({ transaction, aiAnalysis }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <ModernCard gradient>
      <CardContent sx={{ p: 4, height: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Box sx={{
            width: 48,
            height: 48,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
          }}>
            <ReceiptLongIcon sx={{ fontSize: 24, color: 'white' }} />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight="800">
              Transaction Details
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Complete payment information
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3, borderColor: 'rgba(0,0,0,0.08)' }} />

        {/* Basic Information */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <InfoIcon /> Basic Information
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <ModernCard hover={false} sx={{ height: '100%' }}>
                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary" fontWeight="600" display="block" gutterBottom>
                    Transaction ID
                  </Typography>
                  <Typography variant="body1" fontWeight="800" fontFamily="monospace">
                    {transaction.id}
                  </Typography>
                </CardContent>
              </ModernCard>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <ModernCard hover={false} sx={{ height: '100%' }}>
                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary" fontWeight="600" display="block" gutterBottom>
                    Invoice ID
                  </Typography>
                  <Typography variant="body1" fontWeight="800" fontFamily="monospace">
                    {transaction.invoiceId}
                  </Typography>
                </CardContent>
              </ModernCard>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <ModernCard hover={false} sx={{ height: '100%' }}>
                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary" fontWeight="600" display="block" gutterBottom>
                    Amount
                  </Typography>
                  <Typography variant="h5" fontWeight="800" color="primary">
                    {formatCurrency(transaction.amount)}
                  </Typography>
                </CardContent>
              </ModernCard>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <ModernCard hover={false} sx={{ height: '100%' }}>
                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary" fontWeight="600" display="block" gutterBottom>
                    Date & Time
                  </Typography>
                  <Typography variant="body2" fontWeight="600">
                    {new Date(transaction.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </Typography>
                </CardContent>
              </ModernCard>
            </Grid>
          </Grid>
        </Box>

        {/* Vendor Information */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <BusinessIcon /> Vendor Information
          </Typography>
          <ModernCard hover={false}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar 
                  sx={{ 
                    width: 60, 
                    height: 60, 
                    bgcolor: alpha('#3b82f6', 0.1),
                    color: '#3b82f6',
                    fontWeight: 700,
                    fontSize: 24,
                  }}
                >
                  {transaction.vendor.charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" fontWeight="800">
                    {transaction.vendor}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {transaction.category}
                  </Typography>
                </Box>
                <Box>
                  <Chip
                    label={transaction.vendorRisk}
                    size="medium"
                    color={transaction.vendorRisk === 'Low' ? 'success' : 
                           transaction.vendorRisk === 'Medium' ? 'warning' : 'error'}
                    sx={{ fontWeight: 700, fontSize: '0.875rem' }}
                  />
                </Box>
              </Box>
            </CardContent>
          </ModernCard>
        </Box>

        {/* Payment Details */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PaymentIcon /> Payment Details
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6} md={3}>
              <Box sx={{ p: 2, bgcolor: 'rgba(0, 0, 0, 0.02)', borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary" fontWeight="600" display="block" gutterBottom>
                  Payment Method
                </Typography>
                <Typography variant="body1" fontWeight="700">{transaction.paymentMethod}</Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ p: 2, bgcolor: 'rgba(0, 0, 0, 0.02)', borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary" fontWeight="600" display="block" gutterBottom>
                  Bank Account
                </Typography>
                <Typography variant="body1" fontWeight="700">****{transaction.accountLast4}</Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ p: 2, bgcolor: 'rgba(0, 0, 0, 0.02)', borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary" fontWeight="600" display="block" gutterBottom>
                  Department
                </Typography>
                <Typography variant="body1" fontWeight="700">{transaction.department}</Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ p: 2, bgcolor: 'rgba(0, 0, 0, 0.02)', borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary" fontWeight="600" display="block" gutterBottom>
                  Cost Center
                </Typography>
                <Typography variant="body1" fontWeight="700">{transaction.costCenter}</Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Context Information */}
        <Box>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AccountTreeIcon /> Context Information
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <Chip
              icon={<LocationOnIcon />}
              label={transaction.location}
              size="medium"
              variant="outlined"
              sx={{ fontWeight: 600, borderRadius: 3 }}
            />
            <Chip
              icon={<DeviceUnknownIcon />}
              label={transaction.device}
              size="medium"
              variant="outlined"
              sx={{ fontWeight: 600, borderRadius: 3 }}
            />
            <Chip
              icon={<AccountCircleIcon />}
              label={transaction.user}
              size="medium"
              variant="outlined"
              sx={{ fontWeight: 600, borderRadius: 3 }}
            />
            <Chip
              icon={<BusinessIcon />}
              label={transaction.department}
              size="medium"
              variant="outlined"
              sx={{ fontWeight: 600, borderRadius: 3 }}
            />
          </Box>
        </Box>
      </CardContent>
    </ModernCard>
  );
};

// AI Analysis Component - Enhanced
const AIAnalysisPanel = ({ analysis }) => {
  return (
    <ModernCard gradient>
      <CardContent sx={{ p: 4, height: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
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
          <Box>
            <Typography variant="h5" fontWeight="800">
              AI Risk Analysis
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Powered by machine learning algorithms
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3, borderColor: 'rgba(0,0,0,0.08)' }} />

        {/* Risk Score with Circular Progress */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
            <CircularProgress
              variant="determinate"
              value={analysis.riskScore}
              size={120}
              thickness={4}
              sx={{ 
                color: analysis.riskScore >= 85 ? '#ef4444' : 
                       analysis.riskScore >= 70 ? '#f59e0b' : 
                       analysis.riskScore >= 50 ? '#3b82f6' : '#10b981'
              }}
            />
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
              <Typography variant="h3" fontWeight="800">
                {analysis.riskScore}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                /100
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 1 }}>
            <Chip
              label={analysis.riskLevel}
              color={analysis.riskLevel === 'High' ? 'error' : 
                     analysis.riskLevel === 'Medium' ? 'warning' : 'success'}
              sx={{ fontWeight: 700 }}
            />
            <Chip
              label={`${analysis.confidence}% confidence`}
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
          </Box>
        </Box>

        {/* Risk Factors */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <WarningIcon /> Detected Risk Factors
          </Typography>
          <Stack spacing={2}>
            {analysis.riskFactors.map((factor, index) => (
              <ModernCard 
                key={index} 
                hover={false}
                sx={{ 
                  borderLeft: `4px solid ${
                    factor.severity === 'High' ? '#ef4444' : 
                    factor.severity === 'Medium' ? '#f59e0b' : '#3b82f6'
                  }`,
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: alpha(
                        factor.severity === 'High' ? '#ef4444' : 
                        factor.severity === 'Medium' ? '#f59e0b' : '#3b82f6', 
                        0.1
                      ),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <WarningIcon sx={{ 
                        fontSize: 20, 
                        color: factor.severity === 'High' ? '#ef4444' : 
                               factor.severity === 'Medium' ? '#f59e0b' : '#3b82f6' 
                      }} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body1" fontWeight="700">
                        {factor.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {factor.description}
                      </Typography>
                    </Box>
                    <Chip
                      label={factor.severity}
                      size="small"
                      sx={{
                        bgcolor: alpha(
                          factor.severity === 'High' ? '#ef4444' : 
                          factor.severity === 'Medium' ? '#f59e0b' : '#3b82f6', 
                          0.1
                        ),
                        color: factor.severity === 'High' ? '#ef4444' : 
                               factor.severity === 'Medium' ? '#f59e0b' : '#3b82f6',
                        fontWeight: 700,
                      }}
                    />
                  </Box>
                </CardContent>
              </ModernCard>
            ))}
          </Stack>
        </Box>

        {/* AI Insights */}
        <Box>
          <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <InsightsIcon /> AI Insights & Recommendations
          </Typography>
          <ModernCard hover={false}>
            <CardContent sx={{ p: 3 }}>
              <Alert 
                severity={analysis.riskScore >= 85 ? "error" : 
                         analysis.riskScore >= 70 ? "warning" : "info"}
                icon={false}
                sx={{ 
                  borderRadius: 3,
                  bgcolor: alpha(
                    analysis.riskScore >= 85 ? '#ef4444' : 
                    analysis.riskScore >= 70 ? '#f59e0b' : '#3b82f6', 
                    0.05
                  ),
                  border: `1px solid ${
                    analysis.riskScore >= 85 ? alpha('#ef4444', 0.2) : 
                    analysis.riskScore >= 70 ? alpha('#f59e0b', 0.2) : alpha('#3b82f6', 0.2)
                  }`,
                }}
              >
                <AlertTitle sx={{ fontWeight: 800, fontSize: '1rem', mb: 1 }}>
                  {analysis.recommendation.title}
                </AlertTitle>
                <Typography variant="body2">
                  {analysis.recommendation.description}
                </Typography>
              </Alert>
            </CardContent>
          </ModernCard>
        </Box>
      </CardContent>
    </ModernCard>
  );
};

// Initialize payment review data
const initializePaymentReviewData = () => {
  const savedData = localStorage.getItem('aiPaymentReviewData');
  const oneHourAgo = Date.now() - 3600000;
  const lastUpdated = localStorage.getItem('paymentReviewLastUpdated');

  if (savedData && lastUpdated && parseInt(lastUpdated) > oneHourAgo) {
    return JSON.parse(savedData);
  }

  // Generate mock payment for review
  const generateTransaction = () => {
    const vendors = [
      'Amazon Web Services', 'Microsoft Azure', 'Google Cloud Platform', 
      'Salesforce', 'Adobe Creative Cloud', 'Zoom Enterprise', 'Slack Pro',
      'Atlassian Cloud', 'Twilio API', 'Stripe Payments'
    ];

    const vendor = vendors[Math.floor(Math.random() * vendors.length)];
    const amount = parseFloat((Math.random() * 25000 + 1000).toFixed(2));
    const riskScore = Math.floor(Math.random() * 100);
    
    return {
      id: `TXN-REV-${Math.floor(Math.random() * 9000) + 1000}`,
      invoiceId: `INV-${Math.floor(Math.random() * 9000) + 1000}`,
      vendor,
      amount,
      date: new Date().toISOString(),
      status: 'Pending Review',
      category: ['Cloud Computing', 'Software Licenses', 'Marketing Services', 'Consulting'][Math.floor(Math.random() * 4)],
      paymentMethod: ['Credit Card', 'Bank Transfer', 'Corporate Card'][Math.floor(Math.random() * 3)],
      accountLast4: Math.floor(Math.random() * 9000) + 1000,
      location: ['US-East', 'US-West', 'EU-Central'][Math.floor(Math.random() * 3)],
      device: ['Desktop Web', 'Mobile App', 'API'][Math.floor(Math.random() * 3)],
      user: ['John Smith', 'Emma Wilson', 'Michael Chen'][Math.floor(Math.random() * 3)],
      department: ['Engineering', 'Marketing', 'Finance'][Math.floor(Math.random() * 3)],
      costCenter: `CC-${Math.floor(Math.random() * 900) + 100}`,
      vendorRisk: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
      description: `Payment for ${vendor.toLowerCase()} services - ${['Monthly subscription', 'Annual license', 'Project fees', 'Consulting services'][Math.floor(Math.random() * 4)]}`,
    };
  };

  const transaction = generateTransaction();

  // Generate AI Analysis
  const generateAIAnalysis = () => {
    const riskScore = Math.floor(Math.random() * 100);
    const riskLevel = riskScore >= 85 ? 'High' : riskScore >= 70 ? 'Medium' : 'Low';
    
    const riskFactors = [
      {
        title: 'Unusual Amount',
        description: 'Amount is 150% above historical average',
        severity: 'High'
      },
      {
        title: 'New Vendor Pattern',
        description: 'First transaction with this vendor this quarter',
        severity: 'Medium'
      },
      {
        title: 'Time Anomaly',
        description: 'Transaction outside normal business hours',
        severity: 'Low'
      }
    ];

    const recommendations = {
      high: {
        title: 'Immediate Review Required',
        description: 'Multiple high-risk factors detected. Recommend detailed investigation before approval.'
      },
      medium: {
        title: 'Review Recommended',
        description: 'Some risk factors present. Review vendor documentation before approval.'
      },
      low: {
        title: 'Low Risk Transaction',
        description: 'Minimal risk detected. Standard approval process recommended.'
      }
    };

    return {
      riskScore,
      riskLevel,
      confidence: Math.floor(Math.random() * 20) + 80,
      riskFactors: riskFactors.slice(0, Math.floor(Math.random() * 3) + 1),
      recommendation: recommendations[riskLevel.toLowerCase()]
    };
  };

  // Generate Historical Data
  const generateHistoricalData = () => {
    const similarCount = Math.floor(Math.random() * 10) + 5;
    const avgAmount = transaction.amount * (0.7 + Math.random() * 0.6);
    const maxAmount = avgAmount * 1.5;

    const transactions = Array.from({ length: similarCount }, (_, i) => ({
      id: `TXN-HIST-${i + 1}`,
      amount: parseFloat((avgAmount * (0.8 + Math.random() * 0.4)).toFixed(2)),
      date: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      status: ['Approved', 'Approved', 'Approved', 'Flagged'][Math.floor(Math.random() * 4)],
      user: ['John Smith', 'Emma Wilson', 'Michael Chen'][Math.floor(Math.random() * 3)],
    }));

    return {
      similarCount,
      avgAmount: parseFloat(avgAmount.toFixed(2)),
      maxAmount: parseFloat(maxAmount.toFixed(2)),
      transactions
    };
  };

  // Generate Audit Trail
  const generateAuditTrail = () => {
    const actions = ['Created', 'AI Analyzed', 'Assigned for Review', 'Initial Review', 'Flagged for Verification'];
    const users = ['System', 'AI Model', 'John Smith', 'Emma Wilson', 'Michael Chen'];
    const risks = ['Low', 'Medium', 'High'];

    return Array.from({ length: 5 }, (_, i) => ({
      id: `AUDIT-${i + 1}`,
      action: actions[i],
      user: users[i],
      timestamp: new Date(Date.now() - (4 - i) * 60 * 60 * 1000).toISOString(),
      notes: i === 4 ? 'Unusual amount detected, requires manager approval' : 
             i === 3 ? 'Initial review completed, pending final decision' : 
             i === 2 ? 'Assigned to payment review queue' : 
             i === 1 ? 'AI analysis completed with risk assessment' : 
             'Transaction created in system',
      risk: i === 4 ? 'High' : i === 3 ? 'Medium' : 'Low',
      reason: i === 4 ? 'Amount exceeds threshold' : null
    }));
  };

  // Generate pending transactions queue
  const generatePendingQueue = () => {
    return Array.from({ length: 8 }, (_, i) => ({
      id: `QUEUE-${i + 1}`,
      transactionId: `TXN-PEND-${1000 + i}`,
      vendor: ['Amazon AWS', 'Microsoft Azure', 'Google Cloud', 'Salesforce'][Math.floor(Math.random() * 4)],
      amount: parseFloat((Math.random() * 20000 + 1000).toFixed(2)),
      date: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      priority: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
      assignedTo: i < 3 ? 'You' : ['Team A', 'Team B', 'Unassigned'][Math.floor(Math.random() * 3)],
      status: i < 2 ? 'Urgent' : ['New', 'In Review'][Math.floor(Math.random() * 2)],
    }));
  };

  const data = {
    currentTransaction: transaction,
    aiAnalysis: generateAIAnalysis(),
    historicalData: generateHistoricalData(),
    auditTrail: generateAuditTrail(),
    pendingQueue: generatePendingQueue(),
    reviewStats: {
      totalReviewed: 145,
      approved: 120,
      flagged: 18,
      blocked: 7,
      avgReviewTime: '2.3 hours'
    },
    lastUpdated: new Date().toISOString(),
  };

  localStorage.setItem('aiPaymentReviewData', JSON.stringify(data));
  localStorage.setItem('paymentReviewLastUpdated', Date.now().toString());
  
  return data;
};

// Enhanced Table Pagination Actions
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

// Main Payment Review Component
const PaymentReview = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [reviewData, setReviewData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState(0);
  const [decisionMade, setDecisionMade] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    loadReviewData();
  }, []);

  const loadReviewData = () => {
    setIsLoading(true);
    setTimeout(() => {
      const data = initializePaymentReviewData();
      setReviewData(data);
      setSelectedTransaction(data.currentTransaction);
      setIsLoading(false);
    }, 800);
  };

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
    setPage(0);
  };

  const handleDecision = (transactionId, decision, notes, risk) => {
    // Add to audit trail
    const newAuditLog = {
      id: `AUDIT-NEW-${Date.now()}`,
      action: decision === 'approve' ? 'Approved' : 
              decision === 'flag' ? 'Flagged' : 'Blocked',
      user: 'Current User',
      timestamp: new Date().toISOString(),
      notes: notes,
      risk: risk.charAt(0).toUpperCase() + risk.slice(1),
      reason: decision === 'approve' ? 'All checks passed' : 
              decision === 'flag' ? 'Requires additional verification' : 'High risk detected'
    };

    const updatedData = {
      ...reviewData,
      auditTrail: [newAuditLog, ...reviewData.auditTrail],
      pendingQueue: reviewData.pendingQueue.filter(t => t.transactionId !== transactionId),
      reviewStats: {
        ...reviewData.reviewStats,
        [decision === 'approve' ? 'approved' : 
         decision === 'flag' ? 'flagged' : 'blocked']: 
         reviewData.reviewStats[decision === 'approve' ? 'approved' : 
                               decision === 'flag' ? 'flagged' : 'blocked'] + 1
      }
    };

    setReviewData(updatedData);
    setDecisionMade(true);
    localStorage.setItem('aiPaymentReviewData', JSON.stringify(updatedData));

    // Auto-load next transaction after delay
    setTimeout(() => {
      const nextTransaction = updatedData.pendingQueue[0];
      if (nextTransaction) {
        // In a real app, you would load the actual transaction details
        const newTransaction = {
          ...reviewData.currentTransaction,
          id: nextTransaction.transactionId,
          vendor: nextTransaction.vendor,
          amount: nextTransaction.amount,
          date: nextTransaction.date,
        };
        setSelectedTransaction(newTransaction);
        setDecisionMade(false);
        setReviewNotes('');
      }
    }, 2000);
  };

  const handleSelectTransaction = (transaction) => {
    // In a real app, you would load the actual transaction details
    const newTransaction = {
      ...reviewData.currentTransaction,
      id: transaction.transactionId,
      vendor: transaction.vendor,
      amount: transaction.amount,
      date: transaction.date,
    };
    setSelectedTransaction(newTransaction);
    setDecisionMade(false);
    setReviewNotes('');
    setSelectedTab(0);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleFilterMenuOpen = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterMenuClose = () => {
    setFilterAnchorEl(null);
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
          <GavelIcon 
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
          Loading Payment Review
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Initializing AI-powered review system...
        </Typography>
      </Box>
    );
  }

  const { currentTransaction, aiAnalysis, historicalData, auditTrail, pendingQueue, reviewStats } = reviewData;
  const transaction = selectedTransaction || currentTransaction;

  // Pagination for queue
  const paginatedQueue = pendingQueue.slice(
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
                  <GavelIcon sx={{ fontSize: 40 }} />
                  <Typography variant="h3" fontWeight="800">
                    Payment Review Workflow
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600 }}>
                  AI-assisted decision making with detailed transaction inspection
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={() => console.log('Export review data')}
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
                  onClick={loadReviewData}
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
              <Typography color="white" sx={{ fontWeight: 700 }}>Payment Review</Typography>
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
                title="Total Reviewed"
                value={reviewStats.totalReviewed}
                change={12.5}
                icon={<TaskIcon sx={{ fontSize: 28, color: '#2563eb' }} />}
                color="#2563eb"
                subtitle="All time transactions"
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Approved"
                value={reviewStats.approved}
                change={8.3}
                icon={<ThumbUpIcon sx={{ fontSize: 28, color: '#10b981' }} />}
                color="#10b981"
                subtitle={`${Math.round((reviewStats.approved / reviewStats.totalReviewed) * 100)}% rate`}
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Flagged"
                value={reviewStats.flagged}
                change={-2.1}
                icon={<FlagIcon sx={{ fontSize: 28, color: '#f59e0b' }} />}
                color="#f59e0b"
                subtitle="Requires verification"
                trendIcon="down"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Avg Review Time"
                value={reviewStats.avgReviewTime}
                change={-15.2}
                icon={<AccessTimeIcon sx={{ fontSize: 28, color: '#8b5cf6' }} />}
                color="#8b5cf6"
                subtitle="From submission to decision"
                trendIcon="down"
              />
            </Grid>
          </Grid>
        </FadeIn>

        {/* Filter Section for Queue Tab */}
        {selectedTab === 1 && (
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
                    placeholder="Search queue transactions, vendors..."
                    variant="outlined"
                    size="medium"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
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
                      <ListItemText primary="Priority Level" />
                    </MenuItem>
                    <MenuItem>
                      <ListItemText primary="Amount Range" />
                    </MenuItem>
                    <MenuItem>
                      <ListItemText primary="Assignment Status" />
                    </MenuItem>
                  </Menu>

                  {/* Clear Filters */}
                  {searchTerm && (
                    <Button 
                      size="medium" 
                      onClick={() => setSearchTerm('')}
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

        {/* Tabs */}
        <FadeIn delay={400}>
          <ModernCard sx={{ mb: 4, borderRadius: 3 }}>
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
                icon={<RemoveRedEyeIcon />} 
                iconPosition="start"
                label="Current Review"
              />
              <Tab 
                icon={<PendingActionsIcon />} 
                iconPosition="start"
                label={`Pending Queue (${pendingQueue.length})`}
              />
              <Tab 
                icon={<AssessmentIcon />} 
                iconPosition="start"
                label="Review Analytics"
              />
            </Tabs>
          </ModernCard>
        </FadeIn>

        {/* Current Review Tab */}
        {selectedTab === 0 && (
          <FadeIn delay={500}>
            <StaggerContainer stagger={100}>
              <Stack spacing={4}>
                {/* Transaction Header */}
                <ModernCard gradient>
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ 
                      display: 'flex', 
                      flexDirection: { xs: 'column', md: 'row' },
                      justifyContent: 'space-between', 
                      alignItems: { xs: 'flex-start', md: 'center' },
                      gap: 3, 
                      flexWrap: 'wrap' 
                    }}>
                      <Box sx={{ flex: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                          <Avatar 
                            sx={{ 
                              width: 60, 
                              height: 60, 
                              bgcolor: alpha('#3b82f6', 0.1),
                              color: '#3b82f6',
                              fontWeight: 700,
                              fontSize: 24,
                            }}
                          >
                            {transaction.vendor.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="h4" fontWeight="800">
                              {transaction.vendor}
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                              {transaction.description}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                      <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                        <Typography variant="h2" fontWeight="800" color="primary" gutterBottom>
                          ${transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                          <Chip
                            label={transaction.status}
                            color="primary"
                            sx={{ fontWeight: 700 }}
                          />
                          <Typography variant="caption" color="text.secondary">
                            {transaction.id} • {new Date(transaction.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </ModernCard>

                {/* Main Review Grid */}
                <Grid container spacing={4}>
                  {/* Left Column */}
                  <Grid item xs={12} lg={8}>
                    <Stack spacing={4}>
                      <TransactionDetails transaction={transaction} aiAnalysis={aiAnalysis} />
                      <HistoricalComparison transaction={transaction} historicalData={historicalData} />
                      <AuditTrail transactionId={transaction.id} auditLogs={auditTrail} />
                    </Stack>
                  </Grid>

                  {/* Right Column */}
                  <Grid item xs={12} lg={4}>
                    <Stack spacing={4}>
                      <AIAnalysisPanel analysis={aiAnalysis} />
                      <ReviewDecision 
                        transaction={transaction} 
                        onDecision={handleDecision}
                      />
                      
                      {/* Quick Stats */}
                      <ModernCard gradient>
                        <CardContent sx={{ p: 4 }}>
                          <Typography variant="h6" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <SpeedIcon /> Review Performance
                          </Typography>
                          <Divider sx={{ my: 2, borderColor: 'rgba(0,0,0,0.08)' }} />
                          <Grid container spacing={3}>
                            <Grid item xs={6}>
                              <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                                  Avg Review Time
                                </Typography>
                                <Typography variant="h4" fontWeight="800">
                                  {reviewStats.avgReviewTime}
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={6}>
                              <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                                  Your Reviews Today
                                </Typography>
                                <Typography variant="h4" fontWeight="800" color="primary">
                                  12
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={6}>
                              <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                                  Approval Rate
                                </Typography>
                                <Typography variant="h4" fontWeight="800" color="#10b981">
                                  {Math.round((reviewStats.approved / reviewStats.totalReviewed) * 100)}%
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={6}>
                              <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                                  Queue Position
                                </Typography>
                                <Typography variant="h4" fontWeight="800">
                                  #{pendingQueue.length + 1}
                                </Typography>
                              </Box>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </ModernCard>
                    </Stack>
                  </Grid>
                </Grid>

                {/* Decision Status */}
                {decisionMade && (
                  <FadeIn>
                    <ModernCard>
                      <CardContent sx={{ p: 3 }}>
                        <Alert 
                          severity="success" 
                          icon={<CheckCircleIcon />}
                          sx={{ 
                            borderRadius: 3,
                            bgcolor: alpha('#10b981', 0.1),
                            border: `1px solid ${alpha('#10b981', 0.2)}`,
                          }}
                          action={
                            <Stack direction="row" spacing={1}>
                              <Button 
                                color="inherit" 
                                size="small" 
                                onClick={() => setDecisionMade(false)}
                                sx={{ fontWeight: 700 }}
                              >
                                UNDO
                              </Button>
                              <Button 
                                color="primary" 
                                size="small" 
                                variant="outlined"
                                onClick={loadReviewData}
                                sx={{ fontWeight: 700 }}
                              >
                                NEXT
                              </Button>
                            </Stack>
                          }
                        >
                          <AlertTitle sx={{ fontWeight: 800, fontSize: '1rem' }}>
                            Decision Submitted Successfully
                          </AlertTitle>
                          Your review decision has been recorded in the audit trail. Loading next transaction...
                        </Alert>
                      </CardContent>
                    </ModernCard>
                  </FadeIn>
                )}
              </Stack>
            </StaggerContainer>
          </FadeIn>
        )}

        {/* Pending Queue Tab */}
        {selectedTab === 1 && (
          <FadeIn delay={500}>
            <ModernCard sx={{ borderRadius: 3, overflow: 'hidden' }}>
              <CardContent sx={{ p: 0 }}>
                <Box sx={{ p: 4, borderBottom: 1, borderColor: 'divider', bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="h4" fontWeight="800">
                        Pending Review Queue
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                        {pendingQueue.length} transactions awaiting review
                      </Typography>
                    </Box>
                    <GradientBadge>
                      {pendingQueue.length} pending
                    </GradientBadge>
                  </Box>
                </Box>
                
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                        <TableCell sx={{ fontWeight: 800 }}>Transaction</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Vendor</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Amount</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Priority</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Assigned To</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {paginatedQueue.map((item) => (
                        <TableRow 
                          key={item.id}
                          hover
                          selected={selectedTransaction?.id === item.transactionId}
                          sx={{ 
                            '&:hover': { 
                              cursor: 'pointer',
                              backgroundColor: alpha('#3b82f6', 0.02)
                            },
                            '&.Mui-selected': {
                              backgroundColor: alpha('#3b82f6', 0.04),
                            }
                          }}
                          onClick={() => handleSelectTransaction(item)}
                        >
                          <TableCell>
                            <Box>
                              <Typography variant="body1" fontWeight="700">
                                {item.transactionId}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {new Date(item.date).toLocaleDateString('en-US', { 
                                  month: 'short', 
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Avatar 
                                sx={{ 
                                  width: 32, 
                                  height: 32, 
                                  bgcolor: alpha('#3b82f6', 0.1),
                                  color: '#3b82f6',
                                  fontWeight: 700,
                                  fontSize: 14,
                                }}
                              >
                                {item.vendor.charAt(0)}
                              </Avatar>
                              <Typography variant="body2" fontWeight="600">
                                {item.vendor}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell align="right">
                            <Typography variant="h6" fontWeight="800" color="primary">
                              ${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={item.priority}
                              size="small"
                              sx={{
                                bgcolor: alpha(item.priority === 'High' ? '#ef4444' : 
                                             item.priority === 'Medium' ? '#f59e0b' : '#10b981', 0.1),
                                color: item.priority === 'High' ? '#ef4444' : 
                                       item.priority === 'Medium' ? '#f59e0b' : '#10b981',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={item.assignedTo}
                              size="small"
                              variant={item.assignedTo === 'You' ? 'filled' : 'outlined'}
                              color={item.assignedTo === 'You' ? 'primary' : 'default'}
                              sx={{ fontWeight: 700 }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={item.status}
                              size="small"
                              sx={{
                                bgcolor: alpha(item.status === 'Urgent' ? '#ef4444' : '#3b82f6', 0.1),
                                color: item.status === 'Urgent' ? '#ef4444' : '#3b82f6',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell align="right">
                            <Button
                              size="small"
                              variant="contained"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectTransaction(item);
                                setSelectedTab(0);
                              }}
                              sx={{ 
                                borderRadius: 3,
                                fontWeight: 700,
                                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                                '&:hover': {
                                  transform: 'translateY(-2px)',
                                  boxShadow: '0 8px 24px rgba(59, 130, 246, 0.4)',
                                },
                                transition: 'all 0.3s ease',
                              }}
                            >
                              Review Now
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    <TableFooter>
                      <TableRow>
                        <TablePagination
                          rowsPerPageOptions={[5, 10, 25]}
                          colSpan={7}
                          count={pendingQueue.length}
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
              </CardContent>
            </ModernCard>
          </FadeIn>
        )}

        {/* Review Analytics Tab */}
        {selectedTab === 2 && (
          <FadeIn delay={500}>
            <StaggerContainer stagger={100}>
              <Stack spacing={4}>
                {/* Analytics Overview */}
                <ModernCard gradient>
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                      <Box>
                        <Typography variant="h4" fontWeight="800" gutterBottom>
                          Review Performance Analytics
                        </Typography>
                        <Typography variant="h6" color="text.secondary">
                          Comprehensive insights into review patterns and efficiency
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
                    
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4 }}>
                      <GradientBadge icon={TimelineIcon}>
                        30-Day Performance
                      </GradientBadge>
                      <GradientBadge icon={AutoGraphIcon}>
                        AI Accuracy Metrics
                      </GradientBadge>
                      <GradientBadge icon={ShowChartIcon}>
                        Trend Analysis
                      </GradientBadge>
                    </Box>

                    <Grid container spacing={3}>
                      <Grid item xs={12} md={4}>
                        <ModernCard hover={false} sx={{ height: '100%' }}>
                          <CardContent sx={{ p: 3, textAlign: 'center' }}>
                            <Typography variant="h2" fontWeight="800" color="#10b981">
                              94.7%
                            </Typography>
                            <Typography variant="caption" color="text.secondary" fontWeight="600">
                              AI Detection Accuracy
                            </Typography>
                            <LinearProgress 
                              variant="determinate" 
                              value={94.7}
                              sx={{ 
                                mt: 2,
                                height: 8, 
                                borderRadius: 4,
                                bgcolor: alpha('#10b981', 0.1),
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: '#10b981',
                                  borderRadius: 4,
                                }
                              }}
                            />
                          </CardContent>
                        </ModernCard>
                      </Grid>
                      
                      <Grid item xs={12} md={4}>
                        <ModernCard hover={false} sx={{ height: '100%' }}>
                          <CardContent sx={{ p: 3, textAlign: 'center' }}>
                            <Typography variant="h2" fontWeight="800" color="#3b82f6">
                              1.8%
                            </Typography>
                            <Typography variant="caption" color="text.secondary" fontWeight="600">
                              False Positive Rate
                            </Typography>
                            <LinearProgress 
                              variant="determinate" 
                              value={1.8}
                              sx={{ 
                                mt: 2,
                                height: 8, 
                                borderRadius: 4,
                                bgcolor: alpha('#3b82f6', 0.1),
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: '#3b82f6',
                                  borderRadius: 4,
                                }
                              }}
                            />
                          </CardContent>
                        </ModernCard>
                      </Grid>
                      
                      <Grid item xs={12} md={4}>
                        <ModernCard hover={false} sx={{ height: '100%' }}>
                          <CardContent sx={{ p: 3, textAlign: 'center' }}>
                            <Typography variant="h2" fontWeight="800" color="#ec4899">
                              23 min
                            </Typography>
                            <Typography variant="caption" color="text.secondary" fontWeight="600">
                              Avg Response Time
                            </Typography>
                            <LinearProgress 
                              variant="determinate" 
                              value={85}
                              sx={{ 
                                mt: 2,
                                height: 8, 
                                borderRadius: 4,
                                bgcolor: alpha('#ec4899', 0.1),
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: '#ec4899',
                                  borderRadius: 4,
                                }
                              }}
                            />
                          </CardContent>
                        </ModernCard>
                      </Grid>
                    </Grid>
                  </CardContent>
                </ModernCard>

                {/* Review Workflow Steps */}
                <ModernCard gradient>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                      <TaskAltIcon /> Review Workflow Steps
                    </Typography>
                    
                    <Stepper orientation={isMobile ? "vertical" : "horizontal"} sx={{ mt: 2 }}>
                      <Step active={true}>
                        <StepLabel>
                          <Typography variant="subtitle2" fontWeight="700">Submission</Typography>
                        </StepLabel>
                      </Step>
                      
                      <Step active={true}>
                        <StepLabel>
                          <Typography variant="subtitle2" fontWeight="700">AI Analysis</Typography>
                        </StepLabel>
                      </Step>
                      
                      <Step active={true}>
                        <StepLabel>
                          <Typography variant="subtitle2" fontWeight="700">Assignment</Typography>
                        </StepLabel>
                      </Step>
                      
                      <Step active={true}>
                        <StepLabel>
                          <Typography variant="subtitle2" fontWeight="700">Review</Typography>
                        </StepLabel>
                      </Step>
                      
                      <Step active={true}>
                        <StepLabel>
                          <Typography variant="subtitle2" fontWeight="700">Decision</Typography>
                        </StepLabel>
                      </Step>
                    </Stepper>

                    <Grid container spacing={3} sx={{ mt: 4 }}>
                      <Grid item xs={12} md={6}>
                        <ModernCard hover={false}>
                          <CardContent>
                            <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                              Performance Metrics
                            </Typography>
                            <List>
                              <ListItem sx={{ px: 0 }}>
                                <ListItemAvatar>
                                  <Avatar sx={{ bgcolor: alpha('#10b981', 0.1), color: '#10b981' }}>
                                    <CheckCircleIcon />
                                  </Avatar>
                                </ListItemAvatar>
                                <ListItemText 
                                  primary="Average Review Time" 
                                  secondary={reviewStats.avgReviewTime}
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                  secondaryTypographyProps={{ fontWeight: 700, color: 'text.primary' }}
                                />
                              </ListItem>
                              <ListItem sx={{ px: 0 }}>
                                <ListItemAvatar>
                                  <Avatar sx={{ bgcolor: alpha('#3b82f6', 0.1), color: '#3b82f6' }}>
                                    <TrendingUpIcon />
                                  </Avatar>
                                </ListItemAvatar>
                                <ListItemText 
                                  primary="Approval Rate" 
                                  secondary={`${Math.round((reviewStats.approved / reviewStats.totalReviewed) * 100)}%`}
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                  secondaryTypographyProps={{ fontWeight: 700, color: 'text.primary' }}
                                />
                              </ListItem>
                            </List>
                          </CardContent>
                        </ModernCard>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <ModernCard hover={false}>
                          <CardContent>
                            <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                              Team Performance
                            </Typography>
                            <List>
                              <ListItem sx={{ px: 0 }}>
                                <ListItemAvatar>
                                  <Avatar sx={{ bgcolor: alpha('#f59e0b', 0.1), color: '#f59e0b' }}>
                                    <PeopleIcon />
                                  </Avatar>
                                </ListItemAvatar>
                                <ListItemText 
                                  primary="Active Reviewers" 
                                  secondary="12 members"
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                  secondaryTypographyProps={{ fontWeight: 700, color: 'text.primary' }}
                                />
                              </ListItem>
                              <ListItem sx={{ px: 0 }}>
                                <ListItemAvatar>
                                  <Avatar sx={{ bgcolor: alpha('#8b5cf6', 0.1), color: '#8b5cf6' }}>
                                    <SpeedIcon />
                                  </Avatar>
                                </ListItemAvatar>
                                <ListItemText 
                                  primary="Queue Processing" 
                                  secondary={`${pendingQueue.length} pending`}
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                  secondaryTypographyProps={{ fontWeight: 700, color: 'text.primary' }}
                                />
                              </ListItem>
                            </List>
                          </CardContent>
                        </ModernCard>
                      </Grid>
                    </Grid>
                  </CardContent>
                </ModernCard>
              </Stack>
            </StaggerContainer>
          </FadeIn>
        )}

        {/* No Results for Queue */}
        {selectedTab === 1 && pendingQueue.length === 0 && (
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
                Queue is Empty
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400 }}>
                All transactions have been reviewed. Great work!
              </Typography>
            </Box>
          </FadeIn>
        )}
      </Container>

      {/* Floating Action Button for Mobile */}
      {isMobile && selectedTab === 0 && (
        <Zoom in>
          <Fab
            color="primary"
            sx={{
              position: 'fixed',
              bottom: 16,
              right: 16,
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            }}
            onClick={() => {
              const nextTransaction = reviewData.pendingQueue[0];
              if (nextTransaction) {
                handleSelectTransaction(nextTransaction);
              }
            }}
          >
            <ArrowForwardIcon />
          </Fab>
        </Zoom>
      )}
    </Box>
  );
};

export default PaymentReview;
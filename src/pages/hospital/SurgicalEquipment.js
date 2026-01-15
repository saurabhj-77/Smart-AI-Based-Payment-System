// File: src/screens/SettingsConfiguration.jsx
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
  TableFooter,
  TablePagination,
  TableSortLabel,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Grid,
  InputLabel,
  Select,
  FormControl,
  List,
  ListItem,
  ListItemAvatar,
  ListItemSecondaryAction,
  Drawer,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Fab,
  Backdrop,
  Snackbar,
  Zoom,
  Container,
  Breadcrumbs,
  Link,
  CardActions,
  CardHeader,
  OutlinedInput,
  useScrollTrigger,
  ListItemButton,
  Collapse,
  DialogContentText,
} from '@mui/material';
import {
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  People as PeopleIcon,
  Tune as TuneIcon,
  Save as SaveIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Security as SecurityIcon,
  ModelTraining as ModelTrainingIcon,
  Email as EmailIcon,
  Sms as SmsIcon,
  Warning as WarningIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Download as DownloadIcon,
  MoreVert as MoreVertIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Info as InfoIcon,
  Flag as FlagIcon,
  Block as BlockIcon,
  Refresh as RefreshIcon,
  Analytics as AnalyticsIcon,
  Psychology as PsychologyIcon,
  AutoFixHigh as AutoFixHighIcon,
  Speed as SpeedIcon,
  ShowChart as ShowChartIcon,
  Assessment as AssessmentIcon,
  History as HistoryIcon,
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
  AdminPanelSettings as AdminPanelSettingsIcon,
  NotificationsOff as NotificationsOffIcon,
  TrendingUpRounded as TrendingUpRoundedIcon,
  TrendingDownRounded as TrendingDownRoundedIcon,
  Timeline as TimelineIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  DonutLarge as DonutLargeIcon,
  DonutSmall as DonutSmallIcon,
  LegendToggle as LegendToggleIcon,
  ToggleOn as ToggleOnIcon,
  ToggleOff as ToggleOffIcon,
  Code as CodeIcon,
  DataExploration as DataExplorationIcon,
  IntegrationInstructions as IntegrationInstructionsIcon,
  CloudUpload as CloudUploadIcon,
  CloudDownload as CloudDownloadIcon,
  Backup as BackupIcon,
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
  SecurityUpdateGood as SecurityUpdateGoodIcon,
  Shield as ShieldIcon,
  VpnKey as VpnKeyIcon,
  Password as PasswordIcon,
  VerifiedUserOutlined as VerifiedUserOutlinedIcon,
  AdminPanelSettingsOutlined as AdminPanelSettingsOutlinedIcon,
  PersonAdd as PersonAddIcon,
  PersonRemove as PersonRemoveIcon,
  Group as GroupIcon,
  GroupAdd as GroupAddIcon,
  GroupRemove as GroupRemoveIcon,
  SupervisedUserCircle as SupervisedUserCircleIcon,
  ManageAccounts as ManageAccountsIcon,
  Badge as BadgeIcon,
  Workspaces as WorkspacesIcon,
  Diversity3 as Diversity3Icon,
  BusinessCenter as BusinessCenterIcon,
  CorporateFare as CorporateFareIcon,
  Domain as DomainIcon,
  Apartment as ApartmentIcon,
  LocationCity as LocationCityIcon,
  MapsHomeWork as MapsHomeWorkIcon,
  MeetingRoom as MeetingRoomIcon,
  Weekend as WeekendIcon,
  AccountBalance as AccountBalanceIcon,
  AccountBalanceWallet as AccountBalanceWalletIcon,
  AttachMoney as AttachMoneyIcon,
  MonetizationOn as MonetizationOnIcon,
  Paid as PaidIcon,
  CurrencyExchange as CurrencyExchangeIcon,
  Euro as EuroIcon,
  Pound as PoundIcon,
  Yen as YenIcon,
  Rupee as RupeeIcon,
  Language as LanguageIcon,
  Translate as TranslateIcon,
  Public as PublicIcon,
  Globe as GlobeIcon,
  AccessTime as AccessTimeIcon,
  ScheduleSend as ScheduleSendIcon,
  Timer as TimerIcon,
  HourglassEmpty as HourglassEmptyIcon,
  HourglassFull as HourglassFullIcon,
  CalendarMonth as CalendarMonthIcon,
  Event as EventIcon,
  EventAvailable as EventAvailableIcon,
  EventBusy as EventBusyIcon,
  EventNote as EventNoteIcon,
  EventRepeat as EventRepeatIcon,
  UpdateDisabled as UpdateDisabledIcon,
  SystemUpdate as SystemUpdateIcon,
  SystemUpdateAlt as SystemUpdateAltIcon,
  PowerSettingsNew as PowerSettingsNewIcon,
  PowerOff as PowerOffIcon,
  Power as PowerIcon,
  ElectricBolt as ElectricBoltIcon,
  BatteryFull as BatteryFullIcon,
  BatteryChargingFull as BatteryChargingFullIcon,
  BatteryAlert as BatteryAlertIcon,
  BatteryUnknown as BatteryUnknownIcon,
  SdStorage as SdStorageIcon,
  SimCard as SimCardIcon,
  SdCard as SdCardIcon,
  Database as DatabaseIcon,
  SaveAlt as SaveAltIcon,
  Cloud as CloudIcon,
  CloudDone as CloudDoneIcon,
  CloudSync as CloudSyncIcon,
  CloudOff as CloudOffIcon,
  CloudQueue as CloudQueueIcon,
  CloudCircle as CloudCircleIcon,
  CloudDoneOutlined as CloudDoneOutlinedIcon,
  CloudOffOutlined as CloudOffOutlinedIcon,
  CloudQueueOutlined as CloudQueueOutlinedIcon,
  CloudUploadOutlined as CloudUploadOutlinedIcon,
  CloudDownloadOutlined as CloudDownloadOutlinedIcon,
  CloudCircleOutlined as CloudCircleOutlinedIcon,
  SettingsSuggest as SettingsSuggestIcon,
  SettingsApplications as SettingsApplicationsIcon,
  SettingsBackupRestore as SettingsBackupRestoreIcon,
  SettingsBrightness as SettingsBrightnessIcon,
  SettingsCell as SettingsCellIcon,
  SettingsEthernet as SettingsEthernetIcon,
  SettingsInputAntenna as SettingsInputAntennaIcon,
  SettingsInputComponent as SettingsInputComponentIcon,
  SettingsInputComposite as SettingsInputCompositeIcon,
  SettingsInputHdmi as SettingsInputHdmiIcon,
  SettingsInputSvideo as SettingsInputSvideoIcon,
  SettingsOverscan as SettingsOverscanIcon,
  SettingsPhone as SettingsPhoneIcon,
  SettingsPower as SettingsPowerIcon,
  SettingsRemote as SettingsRemoteIcon,
  SettingsVoice as SettingsVoiceIcon,
  Build as BuildIcon,
  BuildCircle as BuildCircleIcon,
  Engineering as EngineeringIcon,
  Handyman as HandymanIcon,
  Construction as ConstructionIcon,
  HomeRepairService as HomeRepairServiceIcon,
  Plumbing as PlumbingIcon,
  ElectricalServices as ElectricalServicesIcon,
  SettingsSystemDaydream as SettingsSystemDaydreamIcon,
  Palette as PaletteIcon,
  ColorLens as ColorLensIcon,
  FormatPaint as FormatPaintIcon,
  Brush as BrushIcon,
  Gradient as GradientIcon,
  Opacity as OpacityIcon,
  InvertColors as InvertColorsIcon,
  Tonality as TonalityIcon,
  Style as StyleIcon,
  TextFormat as TextFormatIcon,
  Title as TitleIcon,
  FontDownload as FontDownloadIcon,
  FormatSize as FormatSizeIcon,
  FormatColorText as FormatColorTextIcon,
  FormatColorFill as FormatColorFillIcon,
  FormatShapes as FormatShapesIcon,
  InsertChart as InsertChartIcon,
  InsertChartOutlined as InsertChartOutlinedIcon,
  Dashboard as DashboardIcon,
  RocketLaunch as RocketLaunchIcon,
  AutoAwesome as AutoAwesomeIcon,
  TimelineOutlined as TimelineOutlinedIcon,
  FirstPage as FirstPageIcon,
  LastPage as LastPageIcon,
  KeyboardArrowLeft as KeyboardArrowLeftIcon,
  KeyboardArrowRight as KeyboardArrowRightIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  ClearAll as ClearAllIcon,
  Print as PrintIcon,
  Share as ShareIcon,
  ContentCopy as ContentCopyIcon,
  Archive as ArchiveIcon,
  Unarchive as UnarchiveIcon,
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
  Wifi as WifiIcon,
  WifiOff as WifiOffIcon,
  SignalCellularAlt as SignalCellularAltIcon,
  SignalWifi4Bar as SignalWifi4BarIcon,
  LockOpen as LockOpenIcon,
  LockClock as LockClockIcon,
  SupervisedUserCircleOutlined as SupervisedUserCircleOutlinedIcon,
  Person as PersonIcon,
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

// Advanced Toggle Component - Enhanced
const AdvancedToggle = ({ label, description, checked, onChange, icon: Icon, color = 'primary', sx }) => {
  const getColor = () => {
    switch (color) {
      case 'error': return '#ef4444';
      case 'warning': return '#f59e0b';
      case 'success': return '#10b981';
      case 'info': return '#3b82f6';
      default: return '#3b82f6';
    }
  };

  const colorValue = getColor();

  return (
    <ModernCard 
      hover={false} 
      sx={{ 
        p: 3, 
        mb: 2,
        bgcolor: checked ? alpha(colorValue, 0.05) : 'transparent',
        borderColor: checked ? alpha(colorValue, 0.2) : 'rgba(255, 255, 255, 0.3)',
        ...sx,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
        {Icon && (
          <Box sx={{
            width: 56,
            height: 56,
            borderRadius: 3,
            background: checked 
              ? `linear-gradient(135deg, ${alpha(colorValue, 0.2)} 0%, ${alpha(colorValue, 0.1)} 100%)`
              : `rgba(0, 0, 0, 0.04)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `1px solid ${checked ? alpha(colorValue, 0.3) : 'rgba(0, 0, 0, 0.08)'}`,
          }}>
            <Icon sx={{ 
              fontSize: 28, 
              color: checked ? colorValue : 'text.secondary' 
            }} />
          </Box>
        )}
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="h6" fontWeight="800" gutterBottom>
                {label}
              </Typography>
              {description && (
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {description}
                </Typography>
              )}
            </Box>
            <Switch
              checked={checked}
              onChange={onChange}
              sx={{
                ml: 2,
                '& .MuiSwitch-switchBase.Mui-checked': {
                  color: colorValue,
                },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                  bgcolor: colorValue,
                  opacity: 1,
                },
              }}
            />
          </Box>
        </Box>
      </Box>
    </ModernCard>
  );
};

// Gradient Progress Bar Component - Enhanced
const GradientProgress = ({ value, label, gradient = ['#3b82f6', '#8b5cf6'], showValue = true, height = 12 }) => (
  <Box sx={{ mb: 3 }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
      <Typography variant="subtitle2" fontWeight="700" color="text.primary">
        {label}
      </Typography>
      {showValue && (
        <Typography variant="h6" fontWeight="800" color="text.primary">
          {value}%
        </Typography>
      )}
    </Box>
    <Box sx={{ 
      position: 'relative', 
      height: height, 
      borderRadius: height / 2, 
      bgcolor: 'rgba(0, 0, 0, 0.04)',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `linear-gradient(90deg, ${alpha(gradient[0], 0.1)}, ${alpha(gradient[1], 0.1)})`,
      }
    }}>
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          width: `${value}%`,
          background: `linear-gradient(90deg, ${gradient[0]}, ${gradient[1]})`,
          borderRadius: height / 2,
          transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: `0 2px 8px ${alpha(gradient[0], 0.3)}`,
        }}
      />
    </Box>
  </Box>
);

// Enhanced Slider Component
const EnhancedSlider = ({ value, onChange, label, min = 0, max = 100, step = 1, marks = [], sx }) => (
  <Box sx={{ mb: 3 }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
      <Typography variant="subtitle2" fontWeight="700" color="text.primary">
        {label}
      </Typography>
      <Typography variant="h6" fontWeight="800" color="primary">
        {value}%
      </Typography>
    </Box>
    <Slider
      value={value}
      onChange={onChange}
      min={min}
      max={max}
      step={step}
      marks={marks.length > 0 ? marks : [
        { value: 0, label: 'Low' },
        { value: 50, label: 'Medium' },
        { value: 100, label: 'High' }
      ]}
      sx={{
        '& .MuiSlider-rail': {
          height: 12,
          borderRadius: 6,
          bgcolor: 'rgba(0, 0, 0, 0.04)',
        },
        '& .MuiSlider-track': {
          height: 12,
          borderRadius: 6,
          background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
          border: 'none',
        },
        '& .MuiSlider-thumb': {
          width: 28,
          height: 28,
          bgcolor: 'white',
          border: '3px solid #3b82f6',
          boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
          '&:hover, &.Mui-focusVisible': {
            boxShadow: `0 0 0 12px ${alpha('#3b82f6', 0.16)}`,
          },
          '&.Mui-active': {
            boxShadow: `0 0 0 16px ${alpha('#3b82f6', 0.16)}`,
          },
        },
        '& .MuiSlider-mark': {
          width: 2,
          height: 8,
          bgcolor: 'currentColor',
          '&.MuiSlider-markActive': {
            bgcolor: '#3b82f6',
          },
        },
        '& .MuiSlider-markLabel': {
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'text.secondary',
        },
        ...sx,
      }}
    />
  </Box>
);

// AI Model Settings Component - Enhanced
const AIModelSettings = ({ settings, onUpdate }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleChange = (key, value) => {
    const updated = { ...localSettings, [key]: value };
    setLocalSettings(updated);
    onUpdate(updated);
  };

  return (
    <Stack spacing={4}>
      {/* Header */}
      <FadeIn>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Box>
                <Typography variant="h3" fontWeight="800" gutterBottom>
                  AI Model Configuration
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Fine-tune AI sensitivity, behavior patterns, and model training
                </Typography>
              </Box>
              <Box sx={{
                width: 64,
                height: 64,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(139, 92, 246, 0.3)',
              }}>
                <ModelTrainingIcon sx={{ fontSize: 32, color: 'white' }} />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <GradientBadge icon={AutoGraphIcon}>
                Machine Learning
              </GradientBadge>
              <GradientBadge icon={PsychologyIcon}>
                Neural Networks
              </GradientBadge>
              <GradientBadge icon={InsightsIcon}>
                Pattern Recognition
              </GradientBadge>
            </Box>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* Fraud Detection Sensitivity */}
      <FadeIn delay={100}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <SecurityIcon /> Fraud Detection Sensitivity
            </Typography>
            
            <GradientProgress 
              value={localSettings.fraudDetectionSensitivity}
              label="Detection Sensitivity Level"
              gradient={['#3b82f6', '#8b5cf6']}
            />
            
            <EnhancedSlider
              value={localSettings.fraudDetectionSensitivity}
              onChange={(e, value) => handleChange('fraudDetectionSensitivity', value)}
              label="Adjust Sensitivity"
            />
            
            <Grid container spacing={3} sx={{ mt: 3 }}>
              <Grid item xs={4}>
                <ModernCard hover={false} sx={{ 
                  p: 3, 
                  textAlign: 'center',
                  borderColor: localSettings.fraudDetectionSensitivity < 40 ? '#3b82f6' : 'transparent',
                  bgcolor: localSettings.fraudDetectionSensitivity < 40 ? alpha('#3b82f6', 0.05) : 'transparent',
                }}>
                  <TrendingDownRoundedIcon sx={{ fontSize: 32, color: '#3b82f6', mb: 2 }} />
                  <Typography variant="subtitle1" fontWeight="800" gutterBottom>
                    Low
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Minimal false positives
                  </Typography>
                </ModernCard>
              </Grid>
              <Grid item xs={4}>
                <ModernCard hover={false} sx={{ 
                  p: 3, 
                  textAlign: 'center',
                  borderColor: localSettings.fraudDetectionSensitivity >= 40 && localSettings.fraudDetectionSensitivity < 70 ? '#f59e0b' : 'transparent',
                  bgcolor: localSettings.fraudDetectionSensitivity >= 40 && localSettings.fraudDetectionSensitivity < 70 ? alpha('#f59e0b', 0.05) : 'transparent',
                }}>
                  <TrendingFlatOutlinedIcon sx={{ fontSize: 32, color: '#f59e0b', mb: 2 }} />
                  <Typography variant="subtitle1" fontWeight="800" gutterBottom>
                    Balanced
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Optimal detection
                  </Typography>
                </ModernCard>
              </Grid>
              <Grid item xs={4}>
                <ModernCard hover={false} sx={{ 
                  p: 3, 
                  textAlign: 'center',
                  borderColor: localSettings.fraudDetectionSensitivity >= 70 ? '#ef4444' : 'transparent',
                  bgcolor: localSettings.fraudDetectionSensitivity >= 70 ? alpha('#ef4444', 0.05) : 'transparent',
                }}>
                  <TrendingUpRoundedIcon sx={{ fontSize: 32, color: '#ef4444', mb: 2 }} />
                  <Typography variant="subtitle1" fontWeight="800" gutterBottom>
                    Aggressive
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Maximum detection
                  </Typography>
                </ModernCard>
              </Grid>
            </Grid>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* Detection Thresholds */}
      <FadeIn delay={200}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <TrackChangesIcon /> Detection Thresholds
            </Typography>
            
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                    Duplicate Detection
                  </Typography>
                  <GradientProgress 
                    value={localSettings.duplicateDetectionThreshold * 100}
                    label="Similarity Threshold"
                    gradient={['#10b981', '#3b82f6']}
                  />
                  <Slider
                    value={localSettings.duplicateDetectionThreshold * 100}
                    onChange={(e, value) => handleChange('duplicateDetectionThreshold', value / 100)}
                    sx={{ mt: 2 }}
                  />
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                    Anomaly Detection Level
                  </Typography>
                  <FormControl fullWidth>
                    <Select
                      value={localSettings.anomalyDetectionLevel}
                      onChange={(e) => handleChange('anomalyDetectionLevel', e.target.value)}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                          bgcolor: 'rgba(0, 0, 0, 0.02)',
                          '&.Mui-focused': {
                            borderColor: '#3b82f6',
                          },
                        },
                      }}
                    >
                      <MenuItem value="low">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <TrendingDownRoundedIcon sx={{ color: '#10b981' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">Low Sensitivity</Typography>
                            <Typography variant="caption" color="text.secondary">Minimal false alerts</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                      <MenuItem value="medium">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <TrendingFlatOutlinedIcon sx={{ color: '#f59e0b' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">Medium Sensitivity</Typography>
                            <Typography variant="caption" color="text.secondary">Balanced detection</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                      <MenuItem value="high">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <TrendingUpRoundedIcon sx={{ color: '#ef4444' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">High Sensitivity</Typography>
                            <Typography variant="caption" color="text.secondary">Maximum detection</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                      <MenuItem value="adaptive">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <AutoGraphIcon sx={{ color: '#8b5cf6' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">Adaptive Learning</Typography>
                            <Typography variant="caption" color="text.secondary">AI-powered adjustment</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* Advanced Model Settings */}
      <FadeIn delay={300}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <SettingsSuggestIcon /> Advanced Model Settings
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <AdvancedToggle
                  label="Real-time Pattern Learning"
                  description="Continuously learn and adapt to new fraud patterns as they emerge"
                  checked={localSettings.enableRealTimeScanning}
                  onChange={(e) => handleChange('enableRealTimeScanning', e.target.checked)}
                  icon={AutoGraphIcon}
                  color="primary"
                />
              </Grid>
              
              <Grid item xs={12} md={6}>
                <AdvancedToggle
                  label="Predictive Risk Analysis"
                  description="Use machine learning to predict future fraud risks before they occur"
                  checked={localSettings.enablePatternLearning}
                  onChange={(e) => handleChange('enablePatternLearning', e.target.checked)}
                  icon={PsychologyIcon}
                  color="warning"
                />
              </Grid>
              
              <Grid item xs={12} md={6}>
                <AdvancedToggle
                  label="Cross-system Intelligence"
                  description="Share intelligence across payment systems for better detection"
                  checked={localSettings.crossSystemIntelligence}
                  onChange={(e) => handleChange('crossSystemIntelligence', e.target.checked)}
                  icon={HubIcon}
                  color="success"
                />
              </Grid>
              
              <Grid item xs={12} md={6}>
                <AdvancedToggle
                  label="Auto-review High Confidence"
                  description="Automatically approve transactions with low risk scores"
                  checked={localSettings.autoReviewConfidence > 0.8}
                  onChange={(e) => handleChange('autoReviewConfidence', e.target.checked ? 0.9 : 0.5)}
                  icon={CheckCircleIcon}
                  color="success"
                />
              </Grid>
            </Grid>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* Model Training & Maintenance */}
      <FadeIn delay={400}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <UpdateIcon /> Model Training & Maintenance
            </Typography>
            
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                    Retraining Frequency
                  </Typography>
                  <FormControl fullWidth>
                    <Select
                      value={localSettings.modelRetrainingFrequency}
                      onChange={(e) => handleChange('modelRetrainingFrequency', e.target.value)}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                          bgcolor: 'rgba(0, 0, 0, 0.02)',
                        },
                      }}
                    >
                      <MenuItem value="daily">Daily - Most frequent updates</MenuItem>
                      <MenuItem value="weekly">Weekly - Balanced performance</MenuItem>
                      <MenuItem value="biweekly">Bi-weekly - Stable performance</MenuItem>
                      <MenuItem value="monthly">Monthly - Conservative updates</MenuItem>
                      <MenuItem value="quarterly">Quarterly - Minimal updates</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                    Auto-review Confidence Threshold
                  </Typography>
                  <GradientProgress 
                    value={localSettings.autoReviewConfidence * 100}
                    label="Confidence Level"
                    gradient={['#10b981', '#3b82f6']}
                  />
                  <Slider
                    value={localSettings.autoReviewConfidence * 100}
                    onChange={(e, value) => handleChange('autoReviewConfidence', value / 100)}
                    sx={{ mt: 2 }}
                  />
                </Box>
              </Grid>
            </Grid>
            
            <Box sx={{ mt: 4, p: 3, bgcolor: alpha('#3b82f6', 0.05), borderRadius: 3 }}>
              <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <CalendarMonthIcon color="primary" /> Next Scheduled Training
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}>
                <Box>
                  <Typography variant="h5" fontWeight="800" gutterBottom>
                    Tomorrow, 2:00 AM UTC
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Estimated duration: 45 minutes
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<PlayArrowIcon />}
                  sx={{
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                    fontWeight: 700,
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 24px rgba(59, 130, 246, 0.4)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Run Now
                </Button>
              </Box>
            </Box>
          </CardContent>
        </ModernCard>
      </FadeIn>
    </Stack>
  );
};

// Notification Settings Component - Enhanced
const NotificationSettings = ({ settings, onUpdate }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleChange = (key, value) => {
    const updated = { ...localSettings, [key]: value };
    setLocalSettings(updated);
    onUpdate(updated);
  };

  const handleNotificationChange = (notificationKey) => {
    const updated = {
      ...localSettings,
      notifyOn: {
        ...localSettings.notifyOn,
        [notificationKey]: !localSettings.notifyOn[notificationKey]
      }
    };
    setLocalSettings(updated);
    onUpdate(updated);
  };

  return (
    <Stack spacing={4}>
      {/* Header */}
      <FadeIn>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Box>
                <Typography variant="h3" fontWeight="800" gutterBottom>
                  Alert & Notification Preferences
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Configure how and when you receive alerts for system events
                </Typography>
              </Box>
              <Box sx={{
                width: 64,
                height: 64,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(245, 158, 11, 0.3)',
              }}>
                <NotificationsActiveIcon sx={{ fontSize: 32, color: 'white' }} />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <GradientBadge icon={EmailIcon}>
                Email Alerts
              </GradientBadge>
              <GradientBadge icon={SmsIcon}>
                SMS Notifications
              </GradientBadge>
              <GradientBadge icon={NotificationsIcon}>
                Push Notifications
              </GradientBadge>
            </Box>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* Notification Channels */}
      <FadeIn delay={100}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <HubIcon /> Notification Channels
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <ModernCard 
                  hover={false}
                  sx={{ 
                    height: '100%',
                    borderColor: localSettings.emailNotifications ? '#3b82f6' : 'transparent',
                    bgcolor: localSettings.emailNotifications ? alpha('#3b82f6', 0.05) : 'transparent',
                  }}
                >
                  <CardContent sx={{ p: 3, textAlign: 'center' }}>
                    <Box sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      background: localSettings.emailNotifications 
                        ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                        : 'rgba(0, 0, 0, 0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px',
                    }}>
                      <EmailIcon sx={{ 
                        fontSize: 32, 
                        color: localSettings.emailNotifications ? 'white' : 'text.secondary' 
                      }} />
                    </Box>
                    <Typography variant="h6" fontWeight="800" gutterBottom>
                      Email
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      Receive alerts via email
                    </Typography>
                    <Switch
                      checked={localSettings.emailNotifications}
                      onChange={(e) => handleChange('emailNotifications', e.target.checked)}
                      color="primary"
                    />
                  </CardContent>
                </ModernCard>
              </Grid>
              
              <Grid item xs={12} md={4}>
                <ModernCard 
                  hover={false}
                  sx={{ 
                    height: '100%',
                    borderColor: localSettings.smsNotifications ? '#f59e0b' : 'transparent',
                    bgcolor: localSettings.smsNotifications ? alpha('#f59e0b', 0.05) : 'transparent',
                  }}
                >
                  <CardContent sx={{ p: 3, textAlign: 'center' }}>
                    <Box sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      background: localSettings.smsNotifications 
                        ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
                        : 'rgba(0, 0, 0, 0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px',
                    }}>
                      <SmsIcon sx={{ 
                        fontSize: 32, 
                        color: localSettings.smsNotifications ? 'white' : 'text.secondary' 
                      }} />
                    </Box>
                    <Typography variant="h6" fontWeight="800" gutterBottom>
                      SMS Alerts
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      Critical alerts via SMS
                    </Typography>
                    <Switch
                      checked={localSettings.smsNotifications}
                      onChange={(e) => handleChange('smsNotifications', e.target.checked)}
                      color="warning"
                    />
                  </CardContent>
                </ModernCard>
              </Grid>
              
              <Grid item xs={12} md={4}>
                <ModernCard 
                  hover={false}
                  sx={{ 
                    height: '100%',
                    borderColor: localSettings.pushNotifications ? '#10b981' : 'transparent',
                    bgcolor: localSettings.pushNotifications ? alpha('#10b981', 0.05) : 'transparent',
                  }}
                >
                  <CardContent sx={{ p: 3, textAlign: 'center' }}>
                    <Box sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      background: localSettings.pushNotifications 
                        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                        : 'rgba(0, 0, 0, 0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px',
                    }}>
                      <NotificationsIcon sx={{ 
                        fontSize: 32, 
                        color: localSettings.pushNotifications ? 'white' : 'text.secondary' 
                      }} />
                    </Box>
                    <Typography variant="h6" fontWeight="800" gutterBottom>
                      Push Notifications
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      Real-time push notifications
                    </Typography>
                    <Switch
                      checked={localSettings.pushNotifications}
                      onChange={(e) => handleChange('pushNotifications', e.target.checked)}
                      color="success"
                    />
                  </CardContent>
                </ModernCard>
              </Grid>
            </Grid>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* Alert Thresholds */}
      <FadeIn delay={200}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <WarningIcon /> Alert Threshold Configuration
            </Typography>
            
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                    High-risk Transaction Alerts
                  </Typography>
                  <GradientProgress 
                    value={localSettings.highRiskThreshold}
                    label="Risk Score Threshold"
                    gradient={['#ef4444', '#f59e0b']}
                  />
                  <EnhancedSlider
                    value={localSettings.highRiskThreshold}
                    onChange={(e, value) => handleChange('highRiskThreshold', value)}
                    label="Adjust Threshold"
                    marks={[
                      { value: 0, label: 'Low' },
                      { value: 50, label: 'Medium' },
                      { value: 100, label: 'High' }
                    ]}
                  />
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                    Anomaly Detection Alerts
                  </Typography>
                  <GradientProgress 
                    value={localSettings.anomalyThreshold}
                    label="Anomaly Score Threshold"
                    gradient={['#f59e0b', '#3b82f6']}
                  />
                  <EnhancedSlider
                    value={localSettings.anomalyThreshold}
                    onChange={(e, value) => handleChange('anomalyThreshold', value)}
                    label="Adjust Threshold"
                    marks={[
                      { value: 0, label: 'Loose' },
                      { value: 50, label: 'Normal' },
                      { value: 100, label: 'Strict' }
                    ]}
                  />
                </Box>
              </Grid>
            </Grid>
            
            <Box sx={{ mt: 4 }}>
              <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                Alert Frequency
              </Typography>
              <FormControl fullWidth>
                <Select
                  value={localSettings.notificationFrequency}
                  onChange={(e) => handleChange('notificationFrequency', e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      bgcolor: 'rgba(0, 0, 0, 0.02)',
                    },
                  }}
                >
                  <MenuItem value="immediate">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <ElectricBoltIcon sx={{ color: '#ef4444' }} />
                      <Box>
                        <Typography variant="body1" fontWeight="600">Immediate (Real-time)</Typography>
                        <Typography variant="caption" color="text.secondary">Alerts sent immediately</Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                  <MenuItem value="hourly">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <AccessTimeIcon sx={{ color: '#f59e0b' }} />
                      <Box>
                        <Typography variant="body1" fontWeight="600">Hourly Digest</Typography>
                        <Typography variant="caption" color="text.secondary">Summarized alerts every hour</Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                  <MenuItem value="daily">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <CalendarMonthIcon sx={{ color: '#3b82f6' }} />
                      <Box>
                        <Typography variant="body1" fontWeight="600">Daily Summary</Typography>
                        <Typography variant="caption" color="text.secondary">Daily summary report</Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                  <MenuItem value="weekly">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <EventIcon sx={{ color: '#8b5cf6' }} />
                      <Box>
                        <Typography variant="body1" fontWeight="600">Weekly Report</Typography>
                        <Typography variant="caption" color="text.secondary">Weekly comprehensive report</Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* Event Type Configuration */}
      <FadeIn delay={300}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <EventIcon /> Event Type Configuration
            </Typography>
            
            <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
              Select which events trigger notifications across your configured channels
            </Typography>
            
            <Grid container spacing={3}>
              {Object.entries(localSettings.notifyOn).map(([key, value]) => (
                <Grid item xs={12} sm={6} md={4} key={key}>
                  <ModernCard 
                    hover={false}
                    sx={{ 
                      cursor: 'pointer',
                      borderColor: value ? '#3b82f6' : 'transparent',
                      bgcolor: value ? alpha('#3b82f6', 0.05) : 'transparent',
                    }}
                    onClick={() => handleNotificationChange(key)}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Checkbox
                          checked={value}
                          onChange={() => handleNotificationChange(key)}
                          color="primary"
                          sx={{ p: 0 }}
                        />
                        <Box>
                          <Typography variant="body1" fontWeight="800">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {getEventDescription(key)}
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </ModernCard>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </ModernCard>
      </FadeIn>
    </Stack>
  );
};

// Helper function for event descriptions
const getEventDescription = (key) => {
  const descriptions = {
    highRiskTransactions: 'Transactions flagged as high risk by AI',
    duplicatePayments: 'Potential duplicate payments detected',
    systemUpdates: 'System maintenance and updates',
    modelUpdates: 'AI model updates and retraining',
    failedPayments: 'Payment processing failures',
    thresholdBreaches: 'Transaction amount threshold breaches',
    suspiciousActivities: 'Suspicious user activities detected',
    complianceAlerts: 'Compliance and regulatory alerts'
  };
  return descriptions[key] || 'System event notification';
};

// User Management Component - Enhanced
const UserManagement = ({ users, roles, onUpdate }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [localUsers, setLocalUsers] = useState(users);
  const [localRoles, setLocalRoles] = useState(roles);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);

  const filteredUsers = localUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleEditUser = (user) => {
    setEditingUser(user);
    setDialogOpen(true);
  };

  const handleDeleteUser = (userId) => {
    setLocalUsers(localUsers.filter(u => u.id !== userId));
    onUpdate('users', localUsers.filter(u => u.id !== userId));
  };

  const handleSaveUser = (userData) => {
    if (editingUser) {
      const updated = localUsers.map(u => u.id === editingUser.id ? { ...u, ...userData } : u);
      setLocalUsers(updated);
      onUpdate('users', updated);
    } else {
      const newUser = {
        id: Date.now(),
        ...userData,
        avatar: userData.name.split(' ').map(n => n[0]).join(''),
        status: 'Active'
      };
      const updated = [...localUsers, newUser];
      setLocalUsers(updated);
      onUpdate('users', updated);
    }
    setDialogOpen(false);
    setEditingUser(null);
  };

  const handleFilterMenuOpen = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterMenuClose = () => {
    setFilterAnchorEl(null);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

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

  return (
    <Stack spacing={4}>
      {/* Header */}
      <FadeIn>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Box>
                <Typography variant="h3" fontWeight="800" gutterBottom>
                  User Management
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Manage system users, roles, permissions, and access levels
                </Typography>
              </Box>
              <Box sx={{
                width: 64,
                height: 64,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
              }}>
                <SupervisedUserCircleIcon sx={{ fontSize: 32, color: 'white' }} />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <GradientBadge icon={PeopleIcon}>
                User Management
              </GradientBadge>
              <GradientBadge icon={AdminPanelSettingsIcon}>
                Role Administration
              </GradientBadge>
              <GradientBadge icon={SecurityIcon}>
                Access Control
              </GradientBadge>
            </Box>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* User Stats & Controls */}
      <FadeIn delay={100}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              flexWrap: 'wrap', 
              gap: 3, 
              mb: 4 
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" fontWeight="800">{localUsers.length}</Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight="600">
                    Total Users
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" fontWeight="800" color="success.main">
                    {localUsers.filter(u => u.status === 'Active').length}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight="600">
                    Active
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" fontWeight="800" color="primary.main">
                    {[...new Set(localUsers.map(u => u.role))].length}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight="600">
                    Roles
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                startIcon={<PersonAddIcon />}
                onClick={() => {
                  setEditingUser(null);
                  setDialogOpen(true);
                }}
                sx={{
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 32px rgba(59, 130, 246, 0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Add New User
              </Button>
            </Box>

            {/* Filters */}
            <Box sx={{ 
              display: 'flex', 
              gap: 3, 
              mb: 4, 
              flexWrap: 'wrap',
              alignItems: 'center' 
            }}>
              <TextField
                size="medium"
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                  sx: { 
                    borderRadius: 3,
                    bgcolor: 'rgba(0, 0, 0, 0.02)',
                  }
                }}
                sx={{ flex: 1, minWidth: 250 }}
              />
              
              <FormControl size="medium" sx={{ minWidth: 180 }}>
                <Select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  sx={{ borderRadius: 3 }}
                >
                  <MenuItem value="all">All Roles</MenuItem>
                  {localRoles.map(role => (
                    <MenuItem key={role.id} value={role.name}>{role.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              
              <Tooltip title="More Filters">
                <IconButton 
                  onClick={handleFilterMenuOpen}
                  sx={{ 
                    width: 48,
                    height: 48,
                    bgcolor: alpha('#3b82f6', 0.1),
                    borderRadius: 3,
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
                  <ListItemText primary="Status" />
                </MenuItem>
                <MenuItem>
                  <ListItemText primary="Department" />
                </MenuItem>
                <MenuItem>
                  <ListItemText primary="Last Active" />
                </MenuItem>
              </Menu>
            </Box>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* Users Table */}
      <FadeIn delay={200}>
        <ModernCard sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ p: 4, borderBottom: 1, borderColor: 'divider', bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h4" fontWeight="800">
                    System Users
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                    {filteredUsers.length} users found
                  </Typography>
                </Box>
                <GradientBadge>
                  {filteredUsers.length} users
                </GradientBadge>
              </Box>
            </Box>
            
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                    <TableCell sx={{ fontWeight: 800 }}>User</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Contact</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Role</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Last Active</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredUsers
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((user) => (
                      <TableRow 
                        key={user.id} 
                        hover
                        sx={{ 
                          '&:hover': { 
                            backgroundColor: alpha(getRoleColor(user.role), 0.02),
                          }
                        }}
                      >
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Avatar 
                              sx={{ 
                                width: 48, 
                                height: 48, 
                                bgcolor: alpha(getRoleColor(user.role), 0.1),
                                color: getRoleColor(user.role),
                                fontWeight: 700,
                                fontSize: 18,
                              }}
                            >
                              {user.avatar}
                            </Avatar>
                            <Box>
                              <Typography variant="body1" fontWeight="800">
                                {user.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                ID: {user.id}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight="600">{user.email}</Typography>
                          <Typography variant="caption" color="text.secondary">{user.phone || 'No phone'}</Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={user.role}
                            size="medium"
                            sx={{
                              bgcolor: alpha(getRoleColor(user.role), 0.1),
                              color: getRoleColor(user.role),
                              fontWeight: 800,
                              borderRadius: 3,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={user.status}
                            size="medium"
                            sx={{
                              bgcolor: user.status === 'Active' ? alpha('#10b981', 0.1) : alpha('#6b7280', 0.1),
                              color: user.status === 'Active' ? '#10b981' : '#6b7280',
                              fontWeight: 800,
                              borderRadius: 3,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight="600">
                            {user.lastActive ? new Date(user.lastActive).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric' 
                            }) : 'Never'}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Stack direction="row" spacing={1} justifyContent="flex-end">
                            <Tooltip title="Edit User">
                              <IconButton 
                                size="medium"
                                onClick={() => handleEditUser(user)}
                                sx={{
                                  bgcolor: alpha('#3b82f6', 0.1),
                                  '&:hover': { bgcolor: alpha('#3b82f6', 0.2) }
                                }}
                              >
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete User">
                              <IconButton 
                                size="medium" 
                                color="error"
                                onClick={() => handleDeleteUser(user.id)}
                                sx={{
                                  bgcolor: alpha('#ef4444', 0.1),
                                  '&:hover': { bgcolor: alpha('#ef4444', 0.2) }
                                }}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="View Activity">
                              <IconButton 
                                size="medium"
                                sx={{
                                  bgcolor: alpha('#8b5cf6', 0.1),
                                  '&:hover': { bgcolor: alpha('#8b5cf6', 0.2) }
                                }}
                              >
                                <RemoveRedEyeIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TablePagination
                      rowsPerPageOptions={[5, 10, 25]}
                      colSpan={6}
                      count={filteredUsers.length}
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

      {/* Roles & Permissions */}
      <FadeIn delay={300}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <AdminPanelSettingsIcon /> Roles & Permissions
            </Typography>

            <Grid container spacing={4}>
              {localRoles.map((role) => (
                <Grid item xs={12} md={6} lg={4} key={role.id}>
                  <ModernCard sx={{ height: '100%' }}>
                    <CardContent sx={{ p: 4 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 3,
                            background: `linear-gradient(135deg, ${getRoleColor(role.name)} 0%, ${alpha(getRoleColor(role.name), 0.7)} 100%)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            {role.icon && <role.icon sx={{ fontSize: 24, color: 'white' }} />}
                          </Box>
                          <Box>
                            <Typography variant="h6" fontWeight="800">
                              {role.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {localUsers.filter(u => u.role === role.name).length} users
                            </Typography>
                          </Box>
                        </Box>
                        <Chip 
                          label={role.level} 
                          size="small" 
                          sx={{ 
                            bgcolor: alpha(getRoleColor(role.name), 0.1),
                            color: getRoleColor(role.name),
                            fontWeight: 700,
                          }}
                        />
                      </Box>

                      <Divider sx={{ my: 3, borderColor: 'rgba(0,0,0,0.08)' }} />

                      <Typography variant="subtitle2" fontWeight="700" gutterBottom sx={{ mb: 2 }}>
                        Key Permissions
                      </Typography>
                      <Stack spacing={2} sx={{ mt: 2 }}>
                        {role.permissions.slice(0, 4).map((permission, idx) => (
                          <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Box sx={{
                              width: 24,
                              height: 24,
                              borderRadius: '50%',
                              bgcolor: alpha('#10b981', 0.1),
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                              <CheckCircleIcon sx={{ fontSize: 14, color: '#10b981' }} />
                            </Box>
                            <Typography variant="body2" fontWeight="600">{permission}</Typography>
                          </Box>
                        ))}
                        {role.permissions.length > 4 && (
                          <Typography variant="caption" color="primary" sx={{ 
                            fontWeight: 700, 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                          }}>
                            <ExpandMoreIcon sx={{ fontSize: 16 }} />
                            +{role.permissions.length - 4} more permissions
                          </Typography>
                        )}
                      </Stack>
                    </CardContent>
                  </ModernCard>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* User Dialog */}
      <UserDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setEditingUser(null);
        }}
        user={editingUser}
        roles={localRoles}
        onSave={handleSaveUser}
      />
    </Stack>
  );
};

// User Dialog Component - Enhanced
const UserDialog = ({ open, onClose, user, roles, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Viewer',
    phone: '',
    department: '',
    status: 'Active'
  });

  useEffect(() => {
    if (user) {
      setFormData(user);
    } else {
      setFormData({
        name: '',
        email: '',
        role: 'Viewer',
        phone: '',
        department: '',
        status: 'Active'
      });
    }
  }, [user]);

  const handleSubmit = () => {
    onSave(formData);
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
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
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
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
            {user ? <EditIcon sx={{ fontSize: 24, color: 'white' }} /> : <PersonAddIcon sx={{ fontSize: 24, color: 'white' }} />}
          </Box>
          <Typography variant="h4" fontWeight="800">
            {user ? 'Edit User' : 'Add New User'}
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 4 }}>
        <Stack spacing={3} sx={{ mt: 2 }}>
          <TextField
            label="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            fullWidth
            required
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
          <TextField
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            fullWidth
            required
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
          <TextField
            label="Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
          <FormControl fullWidth>
            <InputLabel>Role</InputLabel>
            <Select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              label="Role"
              sx={{
                borderRadius: 3,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                }
              }}
            >
              {roles.map(role => (
                <MenuItem key={role.id} value={role.name}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      bgcolor: alpha(getRoleColor(role.name), 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      {role.icon && <role.icon sx={{ fontSize: 16, color: getRoleColor(role.name) }} />}
                    </Box>
                    {role.name}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              label="Status"
              sx={{
                borderRadius: 3,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                }
              }}
            >
              <MenuItem value="Active">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <CheckCircleIcon sx={{ color: '#10b981', fontSize: 20 }} />
                  Active
                </Box>
              </MenuItem>
              <MenuItem value="Inactive">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <ErrorIcon sx={{ color: '#6b7280', fontSize: 20 }} />
                  Inactive
                </Box>
              </MenuItem>
              <MenuItem value="Pending">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <ScheduleIcon sx={{ color: '#f59e0b', fontSize: 20 }} />
                  Pending
                </Box>
              </MenuItem>
              <MenuItem value="Suspended">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <BlockIcon sx={{ color: '#ef4444', fontSize: 20 }} />
                  Suspended
                </Box>
              </MenuItem>
            </Select>
          </FormControl>
          <TextField
            label="Department"
            value={formData.department}
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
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
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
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
          {user ? 'Update User' : 'Create User'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// System Configuration Component - Enhanced
const SystemConfiguration = ({ config, onUpdate }) => {
  const [localConfig, setLocalConfig] = useState(config);

  const handleChange = (key, value) => {
    const updated = { ...localConfig, [key]: value };
    setLocalConfig(updated);
    onUpdate(updated);
  };

  return (
    <Stack spacing={4}>
      {/* Header */}
      <FadeIn>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Box>
                <Typography variant="h3" fontWeight="800" gutterBottom>
                  System Configuration
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Configure system-wide settings, parameters, and integrations
                </Typography>
              </Box>
              <Box sx={{
                width: 64,
                height: 64,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
              }}>
                <BuildIcon sx={{ fontSize: 32, color: 'white' }} />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <GradientBadge icon={TuneIcon}>
                System Preferences
              </GradientBadge>
              <GradientBadge icon={SettingsBackupRestoreIcon}>
                Maintenance
              </GradientBadge>
              <GradientBadge icon={ApiIcon}>
                API & Integrations
              </GradientBadge>
            </Box>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* System Preferences */}
      <FadeIn delay={100}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <TuneIcon /> System Preferences
            </Typography>
            
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, bgcolor: alpha('#3b82f6', 0.05), borderRadius: 3, height: '100%' }}>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                    Default Currency
                  </Typography>
                  <FormControl fullWidth>
                    <Select
                      value={localConfig.currency}
                      onChange={(e) => handleChange('currency', e.target.value)}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                        },
                      }}
                    >
                      <MenuItem value="USD">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <AttachMoneyIcon sx={{ color: '#10b981' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">USD - US Dollar</Typography>
                            <Typography variant="caption" color="text.secondary">United States Dollar</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                      <MenuItem value="EUR">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <EuroIcon sx={{ color: '#3b82f6' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">EUR - Euro</Typography>
                            <Typography variant="caption" color="text.secondary">European Union</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                      <MenuItem value="GBP">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <AttachMoneyIcon sx={{ color: '#ef4444' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">GBP - British Pound</Typography>
                            <Typography variant="caption" color="text.secondary">United Kingdom</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                      <MenuItem value="JPY">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <AttachMoneyIcon sx={{ color: '#f59e0b' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">JPY - Japanese Yen</Typography>
                            <Typography variant="caption" color="text.secondary">Japan</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, bgcolor: alpha('#8b5cf6', 0.05), borderRadius: 3, height: '100%' }}>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom>
                    Timezone
                  </Typography>
                  <FormControl fullWidth>
                    <Select
                      value={localConfig.timezone}
                      onChange={(e) => handleChange('timezone', e.target.value)}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                        },
                      }}
                    >
                      <MenuItem value="UTC">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <PublicIcon sx={{ color: '#3b82f6' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">UTC (Coordinated Universal Time)</Typography>
                            <Typography variant="caption" color="text.secondary">Primary time standard</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                      <MenuItem value="EST">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <AccessTimeIcon sx={{ color: '#10b981' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">EST (Eastern Time)</Typography>
                            <Typography variant="caption" color="text.secondary">Eastern Standard Time</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                      <MenuItem value="PST">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <AccessTimeIcon sx={{ color: '#8b5cf6' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">PST (Pacific Time)</Typography>
                            <Typography variant="caption" color="text.secondary">Pacific Standard Time</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                      <MenuItem value="CET">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <AccessTimeIcon sx={{ color: '#f59e0b' }} />
                          <Box>
                            <Typography variant="body1" fontWeight="600">CET (Central European Time)</Typography>
                            <Typography variant="caption" color="text.secondary">Central Europe</Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Grid>
            </Grid>

            <Divider sx={{ my: 4, borderColor: 'rgba(0,0,0,0.08)' }} />

            {/* Data Processing */}
            <Box>
              <Typography variant="h6" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                <DataUsageIcon /> Data Processing Settings
              </Typography>
              
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="Payment Batch Size"
                    type="number"
                    value={localConfig.paymentBatchSize}
                    onChange={(e) => handleChange('paymentBatchSize', parseInt(e.target.value))}
                    fullWidth
                    helperText="Number of payments processed in each batch"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="API Rate Limit (requests/hour)"
                    type="number"
                    value={localConfig.apiRateLimit}
                    onChange={(e) => handleChange('apiRateLimit', parseInt(e.target.value))}
                    fullWidth
                    helperText="Maximum API requests per hour"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Data Retention Period (days)"
                    type="number"
                    value={localConfig.dataRetentionDays}
                    onChange={(e) => handleChange('dataRetentionDays', parseInt(e.target.value))}
                    fullWidth
                    helperText="How long to keep transaction data"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                      },
                    }}
                  />
                </Grid>
              </Grid>
            </Box>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* System Maintenance */}
      <FadeIn delay={200}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <SettingsBackupRestoreIcon /> System Maintenance
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <AdvancedToggle
                  label="Automatic Backups"
                  description="Automatically backup system data for disaster recovery"
                  checked={localConfig.autoBackup}
                  onChange={(e) => handleChange('autoBackup', e.target.checked)}
                  icon={BackupIcon}
                  color="primary"
                />
                {localConfig.autoBackup && (
                  <Box sx={{ ml: 9, mt: 2 }}>
                    <FormControl fullWidth size="medium">
                      <InputLabel>Backup Frequency</InputLabel>
                      <Select
                        value={localConfig.backupFrequency}
                        onChange={(e) => handleChange('backupFrequency', e.target.value)}
                        label="Backup Frequency"
                        sx={{
                          borderRadius: 3,
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 3,
                          }
                        }}
                      >
                        <MenuItem value="hourly">Hourly - Most frequent</MenuItem>
                        <MenuItem value="daily">Daily - Recommended</MenuItem>
                        <MenuItem value="weekly">Weekly - Conservative</MenuItem>
                        <MenuItem value="monthly">Monthly - Minimal</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                )}
              </Grid>
              
              <Grid item xs={12} md={6}>
                <AdvancedToggle
                  label="Audit Logging"
                  description="Log all system activities for compliance and security"
                  checked={localConfig.auditLogging}
                  onChange={(e) => handleChange('auditLogging', e.target.checked)}
                  icon={DescriptionIcon}
                  color="warning"
                />
              </Grid>
              
              <Grid item xs={12}>
                <AdvancedToggle
                  label="Maintenance Mode"
                  description="Put system in maintenance mode for updates"
                  checked={localConfig.maintenanceMode}
                  onChange={(e) => handleChange('maintenanceMode', e.target.checked)}
                  icon={PowerSettingsNewIcon}
                  color="error"
                />
                {localConfig.maintenanceMode && (
                  <Alert 
                    severity="warning" 
                    sx={{ 
                      mt: 2,
                      borderRadius: 3,
                      bgcolor: alpha('#f59e0b', 0.1),
                      border: `1px solid ${alpha('#f59e0b', 0.2)}`,
                    }}
                  >
                    <AlertTitle sx={{ fontWeight: 800, fontSize: '1rem' }}>
                      Maintenance Mode Active
                    </AlertTitle>
                    The system is currently in maintenance mode. Users will see a maintenance message and won't be able to perform certain actions.
                  </Alert>
                )}
              </Grid>
            </Grid>
          </CardContent>
        </ModernCard>
      </FadeIn>

      {/* API & Integration Settings */}
      <FadeIn delay={300}>
        <ModernCard gradient>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <ApiIcon /> API & Integration Settings
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <AdvancedToggle
                  label="Webhook Notifications"
                  description="Send notifications via webhooks to external systems"
                  checked={localConfig.webhookEnabled}
                  onChange={(e) => handleChange('webhookEnabled', e.target.checked)}
                  icon={WebhookIcon}
                  color="success"
                />
              </Grid>
              
              <Grid item xs={12} md={6}>
                <AdvancedToggle
                  label="External Audit Trail"
                  description="Sync audit trail with external compliance systems"
                  checked={localConfig.externalAudit}
                  onChange={(e) => handleChange('externalAudit', e.target.checked)}
                  icon={CloudSyncIcon}
                  color="primary"
                />
              </Grid>
            </Grid>
            
            <Divider sx={{ my: 4, borderColor: 'rgba(0,0,0,0.08)' }} />
            
            {/* API Keys Management */}
            <Box>
              <Typography variant="h6" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                <VpnKeyIcon /> API Keys Management
              </Typography>
              
              <Button
                variant="contained"
                startIcon={<VpnKeyIcon />}
                onClick={() => console.log('Generate API key')}
                sx={{
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 32px rgba(59, 130, 246, 0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Generate New API Key
              </Button>
              
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Generate new API keys for external system integration and access control.
              </Typography>
            </Box>
          </CardContent>
        </ModernCard>
      </FadeIn>
    </Stack>
  );
};

// Helper function to get role color
const getRoleColor = (role) => {
  const colors = {
    'Admin': '#ef4444',
    'Manager': '#f59e0b',
    'Analyst': '#3b82f6',
    'Reviewer': '#8b5cf6',
    'Viewer': '#6b7280',
    'Auditor': '#10b981',
  };
  return colors[role] || '#3b82f6';
};

// Main Settings Component
const SettingsConfiguration = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [activeTab, setActiveTab] = useState(0);
  const [saveStatus, setSaveStatus] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Initial settings state
  const [settings, setSettings] = useState({
    aiSettings: {
      fraudDetectionSensitivity: 75,
      duplicateDetectionThreshold: 0.85,
      anomalyDetectionLevel: 'medium',
      autoReviewConfidence: 0.9,
      modelRetrainingFrequency: 'weekly',
      enableRealTimeScanning: true,
      enablePatternLearning: true,
      crossSystemIntelligence: false,
      highRiskThreshold: 85,
      anomalyThreshold: 70,
    },
    notificationSettings: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      alertThreshold: 'medium',
      notificationFrequency: 'immediate',
      dailyDigest: true,
      weeklyReport: true,
      criticalAlertsOnly: false,
      highRiskThreshold: 85,
      anomalyThreshold: 70,
      notifyOn: {
        highRiskTransactions: true,
        duplicatePayments: true,
        systemUpdates: false,
        modelUpdates: true,
        failedPayments: true,
        thresholdBreaches: true,
        suspiciousActivities: true,
        complianceAlerts: false,
      }
    },
    systemConfig: {
      paymentBatchSize: 100,
      dataRetentionDays: 365,
      autoBackup: true,
      backupFrequency: 'daily',
      auditLogging: true,
      apiRateLimit: 1000,
      currency: 'USD',
      timezone: 'UTC',
      maintenanceMode: false,
      webhookEnabled: false,
      externalAudit: false,
    },
    users: [
      { id: 1, name: 'John Smith', email: 'john@paymentai.com', role: 'Admin', status: 'Active', avatar: 'JS', lastActive: '2024-01-12' },
      { id: 2, name: 'Sarah Johnson', email: 'sarah@paymentai.com', role: 'Analyst', status: 'Active', avatar: 'SJ', lastActive: '2024-01-11' },
      { id: 3, name: 'Mike Chen', email: 'mike@paymentai.com', role: 'Reviewer', status: 'Active', avatar: 'MC', lastActive: '2024-01-10' },
      { id: 4, name: 'Emma Wilson', email: 'emma@paymentai.com', role: 'Viewer', status: 'Inactive', avatar: 'EW', lastActive: '2024-01-05' },
      { id: 5, name: 'David Brown', email: 'david@paymentai.com', role: 'Manager', status: 'Active', avatar: 'DB', lastActive: '2024-01-12' },
      { id: 6, name: 'Lisa Taylor', email: 'lisa@paymentai.com', role: 'Auditor', status: 'Active', avatar: 'LT', lastActive: '2024-01-11' },
    ],
    roles: [
      { id: 1, name: 'Admin', level: 'Full Access', permissions: ['All permissions', 'System configuration', 'User management', 'Audit logs'], icon: AdminPanelSettingsIcon },
      { id: 2, name: 'Manager', level: 'High Access', permissions: ['Manage users', 'Configure settings', 'View reports', 'Approve payments'], icon: ManageAccountsIcon },
      { id: 3, name: 'Analyst', level: 'Medium Access', permissions: ['View transactions', 'Manage alerts', 'Review flagged payments', 'Generate reports'], icon: AnalyticsIcon },
      { id: 4, name: 'Reviewer', level: 'Medium Access', permissions: ['View transactions', 'Review payments', 'Approve payments'], icon: RemoveRedEyeIcon },
      { id: 5, name: 'Viewer', level: 'Read Only', permissions: ['View transactions', 'View reports'], icon: AssignmentIcon },
      { id: 6, name: 'Auditor', level: 'Audit Access', permissions: ['View audit logs', 'Export data', 'Generate compliance reports'], icon: AssignmentIcon },
    ]
  });

  useEffect(() => {
    // Simulate loading settings
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleSettingsUpdate = (section, data) => {
    setSettings(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const handleSaveAll = () => {
    setSaveStatus('saving');
    // Simulate API call
    setTimeout(() => {
      setSaveStatus('success');
      setSnackbarOpen(true);
      console.log('Settings saved:', settings);
      setTimeout(() => {
        setSaveStatus(null);
      }, 2000);
    }, 1500);
  };

  const handleReset = () => {
    // Reset to defaults
    setSettings({
      ...settings,
      aiSettings: {
        fraudDetectionSensitivity: 75,
        duplicateDetectionThreshold: 0.85,
        anomalyDetectionLevel: 'medium',
        autoReviewConfidence: 0.9,
        modelRetrainingFrequency: 'weekly',
        enableRealTimeScanning: true,
        enablePatternLearning: true,
        crossSystemIntelligence: false,
        highRiskThreshold: 85,
        anomalyThreshold: 70,
      }
    });
    setSnackbarOpen(true);
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `ai-payment-settings-${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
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
          <SettingsIcon 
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
          Loading Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Loading configuration and user preferences...
        </Typography>
      </Box>
    );
  }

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
                  <SettingsIcon sx={{ fontSize: 40 }} />
                  <Typography variant="h3" fontWeight="800">
                    Settings & Configuration
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600 }}>
                  Configure AI models, notifications, users, and system parameters
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={handleExport}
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
                  Export Config
                </Button>
                <Button
                  variant="contained"
                  startIcon={saveStatus === 'saving' ? <CircularProgress size={24} sx={{ color: 'white' }} /> : <SaveIcon />}
                  onClick={handleSaveAll}
                  disabled={saveStatus === 'saving'}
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
                  {saveStatus === 'saving' ? 'Saving...' : 'Save All Settings'}
                </Button>
              </Box>
            </Box>

            {/* Breadcrumbs */}
            <Breadcrumbs sx={{ color: 'white', '& .MuiLink-root': { color: 'rgba(255, 255, 255, 0.8)' } }}>
              <Link href="#" underline="hover" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <DashboardIcon /> Dashboard
              </Link>
              <Typography color="white" sx={{ fontWeight: 700 }}>Settings</Typography>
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
                title="AI Sensitivity"
                value={`${settings.aiSettings.fraudDetectionSensitivity}%`}
                change={2.5}
                icon={<ModelTrainingIcon sx={{ fontSize: 28, color: '#8b5cf6' }} />}
                color="#8b5cf6"
                subtitle="Detection level"
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Active Alerts"
                value={Object.values(settings.notificationSettings.notifyOn).filter(Boolean).length}
                change={8.3}
                icon={<NotificationsActiveIcon sx={{ fontSize: 28, color: '#f59e0b' }} />}
                color="#f59e0b"
                subtitle="Notification types"
                trendIcon="up"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Active Users"
                value={settings.users.filter(u => u.status === 'Active').length}
                change={-1.2}
                icon={<PeopleIcon sx={{ fontSize: 28, color: '#10b981' }} />}
                color="#10b981"
                subtitle={`of ${settings.users.length} total`}
                trendIcon="down"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="System Status"
                value={settings.systemConfig.maintenanceMode ? 'Offline' : 'Online'}
                change={settings.systemConfig.maintenanceMode ? -100 : 0}
                icon={<BuildIcon sx={{ fontSize: 28, color: settings.systemConfig.maintenanceMode ? '#ef4444' : '#3b82f6' }} />}
                color={settings.systemConfig.maintenanceMode ? '#ef4444' : '#3b82f6'}
                subtitle="Availability"
                trendIcon={settings.systemConfig.maintenanceMode ? 'down' : 'flat'}
              />
            </Grid>
          </Grid>
        </FadeIn>

        {/* Tabs */}
        <FadeIn delay={300}>
          <ModernCard sx={{ mb: 4, borderRadius: 3 }}>
            <Tabs 
              value={activeTab} 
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
                icon={<ModelTrainingIcon />} 
                iconPosition="start"
                label="AI Model"
              />
              <Tab 
                icon={<NotificationsActiveIcon />} 
                iconPosition="start"
                label="Notifications"
              />
              <Tab 
                icon={<SupervisedUserCircleIcon />} 
                iconPosition="start"
                label="User Management"
              />
              <Tab 
                icon={<BuildIcon />} 
                iconPosition="start"
                label="System Config"
              />
            </Tabs>
          </ModernCard>
        </FadeIn>

        {/* Tab Content */}
        <FadeIn delay={400}>
          <StaggerContainer stagger={100}>
            <Box sx={{ mb: 4 }}>
              {activeTab === 0 && (
                <AIModelSettings 
                  settings={settings.aiSettings} 
                  onUpdate={(data) => handleSettingsUpdate('aiSettings', data)}
                />
              )}
              {activeTab === 1 && (
                <NotificationSettings 
                  settings={settings.notificationSettings} 
                  onUpdate={(data) => handleSettingsUpdate('notificationSettings', data)}
                />
              )}
              {activeTab === 2 && (
                <UserManagement 
                  users={settings.users} 
                  roles={settings.roles}
                  onUpdate={(section, data) => handleSettingsUpdate(section, data)}
                />
              )}
              {activeTab === 3 && (
                <SystemConfiguration 
                  config={settings.systemConfig} 
                  onUpdate={(data) => handleSettingsUpdate('systemConfig', data)}
                />
              )}
            </Box>
          </StaggerContainer>
        </FadeIn>

        {/* Footer Actions */}
        <FadeIn delay={500}>
          <ModernCard sx={{ 
            borderRadius: 3,
            border: '1px solid rgba(59, 130, 246, 0.2)',
            bgcolor: 'rgba(59, 130, 246, 0.03)',
          }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                <Box>
                  <Typography variant="h6" fontWeight="800" gutterBottom>
                    Configuration Status
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Last saved: Just now • Changes are saved automatically when you switch tabs
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button 
                    variant="outlined" 
                    color="inherit"
                    onClick={handleReset}
                    startIcon={<RestoreIcon />}
                    sx={{ 
                      borderRadius: 3,
                      fontWeight: 700,
                      px: 3,
                      py: 1.5,
                    }}
                  >
                    Reset to Defaults
                  </Button>
                  <Button 
                    variant="contained" 
                    onClick={handleSaveAll}
                    disabled={saveStatus === 'saving'}
                    startIcon={saveStatus === 'saving' ? <CircularProgress size={20} /> : <SaveIcon />}
                    sx={{ 
                      borderRadius: 3,
                      background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                      fontWeight: 700,
                      px: 4,
                      py: 1.5,
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 12px 32px rgba(59, 130, 246, 0.4)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {saveStatus === 'saving' ? 'Saving...' : 'Save All Changes'}
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </ModernCard>
        </FadeIn>
      </Container>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbarOpen(false)} 
          severity="success" 
          sx={{ 
            borderRadius: 3,
            bgcolor: 'white',
            color: 'text.primary',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            '& .MuiAlert-icon': {
              color: '#10b981',
            }
          }}
          icon={<CheckCircleIcon />}
        >
          <AlertTitle sx={{ fontWeight: 800, fontSize: '1rem' }}>
            Settings saved successfully!
          </AlertTitle>
          Your configuration changes have been applied.
        </Alert>
      </Snackbar>

      {/* Floating Action Button for Mobile */}
      {isMobile && (
        <Zoom in>
          <Fab
            color="primary"
            sx={{
              position: 'fixed',
              bottom: 16,
              right: 16,
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            }}
            onClick={handleSaveAll}
          >
            {saveStatus === 'saving' ? (
              <CircularProgress size={24} sx={{ color: 'white' }} />
            ) : (
              <SaveIcon />
            )}
          </Fab>
        </Zoom>
      )}
    </Box>
  );
};

export default SettingsConfiguration;
// File: src/screens/NewPayment.jsx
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
  MenuItem,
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
  Stepper,
  Step,
  StepLabel,
  Grid,
  InputLabel,
  Select,
  FormControl,
  ListItemIcon,
  ListItemText,
  Snackbar,
  FormHelperText,
  OutlinedInput,
  Autocomplete,
  Drawer,
  List,
  ListItem,
  ListItemAvatar,
  ListItemSecondaryAction,
  CardActions,
  Slide,
  Container,
  Breadcrumbs,
  Link,
} from '@mui/material';
import {
  Add as AddIcon,
  Send as SendIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Download as DownloadIcon,
  MoreVert as MoreVertIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  Security as SecurityIcon,
  Payment as PaymentIcon,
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
  Task as TaskIcon,
  TaskAlt as TaskAltIcon,
  PendingActions as PendingActionsIcon,
  Schedule as ScheduleIcon,
  WorkHistory as WorkHistoryIcon,
  AccountCircle as AccountCircleIcon,
  Assignment as AssignmentIcon,
  AssignmentTurnedIn as AssignmentTurnedInIcon,
  Verified as VerifiedIcon,
  VerifiedUser as VerifiedUserIcon,
  HowToReg as HowToRegIcon,
  Policy as PolicyIcon,
  ManageHistory as ManageHistoryIcon,
  Update as UpdateIcon,
  Restore as RestoreIcon,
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
  Shield as ShieldIcon,
  VpnKey as VpnKeyIcon,
  Password as PasswordIcon,
  PersonAdd as PersonAddIcon,
  PersonRemove as PersonRemoveIcon,
  Group as GroupIcon,
  GroupAdd as GroupAddIcon,
  GroupRemove as GroupRemoveIcon,
  SupervisedUserCircle as SupervisedUserCircleIcon,
  ManageAccounts as ManageAccountsIcon,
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
  SettingsSuggest as SettingsSuggestIcon,
  SettingsBackupRestore as SettingsBackupRestoreIcon,
  Build as BuildIcon,
  BuildCircle as BuildCircleIcon,
  Engineering as EngineeringIcon,
  Handyman as HandymanIcon,
  Construction as ConstructionIcon,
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
  Person as PersonIcon,
  Business as BusinessIcon,
  CreditCard as CreditCardIcon,
  AttachFile as AttachFileIcon,
  Category as CategoryIcon,
  LocationOn as LocationOnIcon,
  CalendarToday as CalendarTodayIcon,
  Notes as NotesIcon,
  GppBad as GppBadIcon,
  GppGood as GppGoodIcon,
  Cancel as CancelIcon,
  Check as CheckIcon,
  UploadFile as UploadFileIcon,
  PictureAsPdf as PictureAsPdfIcon,
  Image as ImageIcon,
  Compare as CompareIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Email as EmailIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  ArrowBack as ArrowBackIcon,
  FileCopy as FileCopyIcon,
  TrendingUp as TrendingUpIcon,
  RocketLaunch as RocketLaunchIcon,
  AutoAwesome as AutoAwesomeIcon,
  FiberSmartRecord as FiberSmartRecordIcon,
  DatasetOutlined as DatasetOutlinedIcon,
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

// Slide animation for drawer
const SlideTransition = (props) => (
  <Slide direction="left" {...props} />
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

// Animated Risk Score Display with enhanced design
const RiskScoreDisplay = ({ score, size = 140, showLabel = true, animate = true }) => {
  const getRiskColor = (score) => {
    if (score >= 85) return '#ef4444';
    if (score >= 70) return '#f59e0b';
    if (score >= 50) return '#3b82f6';
    return '#10b981';
  };

  const getRiskLabel = (score) => {
    if (score >= 85) return 'High Risk';
    if (score >= 70) return 'Medium Risk';
    if (score >= 50) return 'Low Risk';
    return 'Safe';
  };

  return (
    <Box sx={{ textAlign: 'center', position: 'relative' }}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        {/* Background circle */}
        <Box
          sx={{
            position: 'absolute',
            top: -10,
            left: -10,
            right: -10,
            bottom: -10,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha(getRiskColor(score), 0.1)} 0%, transparent 70%)`,
            animation: animate ? 'pulse 2s infinite' : 'none',
            '@keyframes pulse': {
              '0%, 100%': { opacity: 0.5 },
              '50%': { opacity: 1 },
            },
          }}
        />
        
        <CircularProgress
          variant="determinate"
          value={100}
          size={size}
          thickness={4}
          sx={{ color: 'rgba(0, 0, 0, 0.04)' }}
        />
        <CircularProgress
          variant="determinate"
          value={score}
          size={size}
          thickness={4}
          sx={{
            position: 'absolute',
            left: 0,
            color: getRiskColor(score),
            animation: animate ? 'progressAnimation 1.5s ease-out' : 'none',
            '@keyframes progressAnimation': {
              '0%': { strokeDashoffset: 440 },
              '100%': { strokeDashoffset: 440 - (score * 440 / 100) },
            },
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
          <Typography variant="h2" fontWeight="800" sx={{
            background: `linear-gradient(135deg, ${getRiskColor(score)} 0%, ${alpha(getRiskColor(score), 0.7)} 100%)`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            {score}
          </Typography>
          {showLabel && (
            <Typography variant="caption" fontWeight="700" sx={{
              mt: 1,
              px: 2,
              py: 0.5,
              borderRadius: 2,
              background: alpha(getRiskColor(score), 0.1),
              color: getRiskColor(score),
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}>
              {getRiskLabel(score)}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};

// AI Analysis Panel Component with enhanced design
const AIAnalysisPanel = ({ analysis, onAnalyze, disabled = false, loading = false }) => {
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (disabled || analyzing) return;
    setAnalyzing(true);
    setTimeout(() => {
      onAnalyze();
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <ModernCard gradient hover={false}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box sx={{
              width: 56,
              height: 56,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(139, 92, 246, 0.3)',
            }}>
              <PsychologyIcon sx={{ fontSize: 28, color: 'white' }} />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight="800" gutterBottom>
                AI Pre-Payment Analysis
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', opacity: 0.9 }}>
                Real-time fraud and duplicate detection powered by machine learning
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            size="large"
            startIcon={analyzing || loading ? <CircularProgress size={20} color="inherit" /> : <AutoGraphIcon />}
            onClick={handleAnalyze}
            disabled={analyzing || disabled || loading}
            sx={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              px: 4,
              py: 1.5,
              borderRadius: 3,
              fontWeight: 700,
              boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                transform: 'translateY(-2px)',
                boxShadow: '0 12px 32px rgba(59, 130, 246, 0.4)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            {analyzing || loading ? 'Analyzing...' : 'Run AI Analysis'}
          </Button>
        </Box>

        <Divider sx={{ 
          mb: 4, 
          borderColor: 'rgba(0, 0, 0, 0.06)',
          '&::before, &::after': {
            borderTop: '1px solid rgba(0, 0, 0, 0.06)',
          }
        }} />

        {analysis ? (
          <Stack spacing={4}>
            {/* Risk Score */}
            <Box sx={{ textAlign: 'center' }}>
              <RiskScoreDisplay score={analysis.riskScore} size={160} />
            </Box>

            {/* Analysis Results */}
            <Box>
              <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ mb: 3 }}>
                AI Findings
              </Typography>
              <Stack spacing={2}>
                {analysis.findings.map((finding, index) => (
                  <Box
                    key={index}
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      border: '1px solid',
                      borderColor: finding.severity === 'high' ? alpha('#ef4444', 0.2) : 
                                  finding.severity === 'medium' ? alpha('#f59e0b', 0.2) : alpha('#3b82f6', 0.2),
                      background: finding.severity === 'high' ? alpha('#ef4444', 0.05) : 
                                 finding.severity === 'medium' ? alpha('#f59e0b', 0.05) : alpha('#3b82f6', 0.05),
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateX(4px)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                      <Box sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: finding.severity === 'high' ? alpha('#ef4444', 0.1) : 
                                   finding.severity === 'medium' ? alpha('#f59e0b', 0.1) : alpha('#3b82f6', 0.1),
                      }}>
                        {finding.severity === 'high' ? (
                          <ErrorIcon sx={{ color: '#ef4444' }} />
                        ) : finding.severity === 'medium' ? (
                          <WarningIcon sx={{ color: '#f59e0b' }} />
                        ) : (
                          <InfoIcon sx={{ color: '#3b82f6' }} />
                        )}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body1" fontWeight="700" gutterBottom>
                          {finding.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', opacity: 0.9 }}>
                          {finding.description}
                        </Typography>
                      </Box>
                      <Chip
                        label={finding.severity.toUpperCase()}
                        size="medium"
                        sx={{
                          bgcolor: finding.severity === 'high' ? alpha('#ef4444', 0.1) : 
                                   finding.severity === 'medium' ? alpha('#f59e0b', 0.1) : alpha('#3b82f6', 0.1),
                          color: finding.severity === 'high' ? '#ef4444' : 
                                 finding.severity === 'medium' ? '#f59e0b' : '#3b82f6',
                          fontWeight: 700,
                          border: '1px solid',
                          borderColor: finding.severity === 'high' ? alpha('#ef4444', 0.3) : 
                                       finding.severity === 'medium' ? alpha('#f59e0b', 0.3) : alpha('#3b82f6', 0.3),
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Box>

            {/* Recommendations */}
            <Box>
              <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ mb: 3 }}>
                AI Recommendations
              </Typography>
              <Alert 
                severity={analysis.recommendation.severity}
                icon={analysis.recommendation.severity === 'success' ? <CheckCircleIcon /> : 
                      analysis.recommendation.severity === 'warning' ? <WarningIcon /> : <ErrorIcon />}
                sx={{
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: analysis.recommendation.severity === 'success' ? alpha('#10b981', 0.2) : 
                               analysis.recommendation.severity === 'warning' ? alpha('#f59e0b', 0.2) : alpha('#ef4444', 0.2),
                  background: analysis.recommendation.severity === 'success' ? alpha('#10b981', 0.05) : 
                              analysis.recommendation.severity === 'warning' ? alpha('#f59e0b', 0.05) : alpha('#ef4444', 0.05),
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                }}
              >
                <AlertTitle sx={{ fontWeight: 700 }}>{analysis.recommendation.title}</AlertTitle>
                {analysis.recommendation.description}
              </Alert>
            </Box>

            {/* Confidence */}
            <Box sx={{ p: 3, bgcolor: alpha('#3b82f6', 0.05), borderRadius: 3, border: '1px solid', borderColor: alpha('#3b82f6', 0.1) }}>
              <Typography variant="subtitle2" fontWeight="700" gutterBottom sx={{ color: 'text.secondary' }}>
                AI Confidence Level
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <LinearProgress 
                  variant="determinate" 
                  value={analysis.confidence} 
                  sx={{ 
                    flex: 1, 
                    height: 12, 
                    borderRadius: 6,
                    bgcolor: alpha('#3b82f6', 0.1),
                    '& .MuiLinearProgress-bar': {
                      background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%)',
                      borderRadius: 6,
                    }
                  }}
                />
                <Typography variant="h5" fontWeight="800" sx={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  {analysis.confidence}%
                </Typography>
              </Box>
            </Box>
          </Stack>
        ) : (
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <Box sx={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 4,
            }}>
              <AutoGraphIcon sx={{ fontSize: 60, color: '#9ca3af' }} />
            </Box>
            <Typography variant="h6" fontWeight="700" gutterBottom>
              No Analysis Performed Yet
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 400, mx: 'auto', mb: 4 }}>
              Click "Run AI Analysis" to check for duplicates, fraud risks, and validate payment details
            </Typography>
            {disabled && (
              <Alert severity="info" sx={{ borderRadius: 3, maxWidth: 400, mx: 'auto' }}>
                Please fill all required payment details to enable AI analysis
              </Alert>
            )}
          </Box>
        )}
      </CardContent>
    </ModernCard>
  );
};

// Transaction History Drawer Component with enhanced design
const TransactionHistoryDrawer = ({ open, onClose, transactions, onViewDetails }) => {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Filter transactions
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = 
      transaction.invoiceNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.vendor?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.payerName?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = 
      filter === 'all' || 
      (filter === 'completed' && transaction.status === 'Completed') ||
      (filter === 'processing' && transaction.status === 'Processing') ||
      (filter === 'failed' && ['Failed', 'Blocked', 'Rejected'].includes(transaction.status)) ||
      (filter === 'high_risk' && transaction.aiAnalysis?.riskScore >= 85);
    
    return matchesSearch && matchesFilter;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'success';
      case 'Processing': return 'info';
      case 'Pending': return 'warning';
      case 'Failed':
      case 'Blocked':
      case 'Rejected': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <CheckCircleIcon fontSize="small" />;
      case 'Processing': return <UpdateIcon fontSize="small" />;
      case 'Pending': return <ScheduleIcon fontSize="small" />;
      case 'Failed':
      case 'Blocked':
      case 'Rejected': return <ErrorIcon fontSize="small" />;
      default: return <InfoIcon fontSize="small" />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 700 },
          bgcolor: 'background.default',
          boxShadow: '-4px 0 32px rgba(0, 0, 0, 0.1)',
        }
      }}
      TransitionComponent={SlideTransition}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box sx={{ 
          p: 4, 
          borderBottom: 1, 
          borderColor: 'divider',
          background: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)',
          color: 'white',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <IconButton onClick={onClose} sx={{ color: 'white' }}>
                <ArrowBackIcon />
              </IconButton>
              <Box>
                <Typography variant="h4" fontWeight="800">
                  Transaction History
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  View and manage all your payment transactions
                </Typography>
              </Box>
            </Box>
            <Badge 
              badgeContent={transactions.length} 
              color="primary"
              sx={{ 
                '& .MuiBadge-badge': { 
                  fontSize: '0.875rem', 
                  height: 28, 
                  minWidth: 28,
                  fontWeight: 700,
                }
              }}
            >
              <HistoryIcon sx={{ fontSize: 32 }} />
            </Badge>
          </Box>
        </Box>

        {/* Filters and Search */}
        <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider' }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                placeholder="Search by invoice, vendor, or payer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 3,
                    background: 'rgba(255, 255, 255, 0.9)',
                  }
                }}
                size="medium"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth size="medium">
                <Select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  sx={{ borderRadius: 3 }}
                >
                  <MenuItem value="all">All Transactions</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="processing">Processing</MenuItem>
                  <MenuItem value="failed">Failed/Blocked</MenuItem>
                  <MenuItem value="high_risk">High Risk Only</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        {/* Stats Summary */}
        <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider' }}>
          <Grid container spacing={3}>
            {[
              { label: 'Total', value: transactions.length, color: '#3b82f6' },
              { label: 'Completed', value: transactions.filter(t => t.status === 'Completed').length, color: '#10b981' },
              { label: 'Processing', value: transactions.filter(t => t.status === 'Processing').length, color: '#f59e0b' },
              { label: 'Failed', value: transactions.filter(t => ['Failed', 'Blocked', 'Rejected'].includes(t.status)).length, color: '#ef4444' },
            ].map((stat, index) => (
              <Grid item xs={6} sm={3} key={index}>
                <ModernCard hover={false}>
                  <CardContent sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h4" fontWeight="800" color={stat.color}>
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" fontWeight={600}>
                      {stat.label}
                    </Typography>
                  </CardContent>
                </ModernCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Transactions List */}
        <Box sx={{ flex: 1, overflow: 'auto' }}>
          {filteredTransactions.length === 0 ? (
            <Box sx={{ p: 8, textAlign: 'center' }}>
              <Box sx={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3,
              }}>
                <HistoryIcon sx={{ fontSize: 48, color: '#9ca3af' }} />
              </Box>
              <Typography variant="h6" fontWeight="700" color="text.primary" gutterBottom>
                No transactions found
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {searchQuery ? 'Try a different search term' : 'No transactions recorded yet'}
              </Typography>
            </Box>
          ) : (
            <List sx={{ p: 2 }}>
              {filteredTransactions
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((transaction, index) => (
                  <FadeIn key={transaction.id || index} delay={index * 50}>
                    <ModernCard sx={{ mb: 2 }}>
                      <ListItem
                        sx={{
                          p: 3,
                          '&:hover': {
                            cursor: 'pointer',
                            '& .MuiAvatar-root': {
                              transform: 'scale(1.1)',
                            }
                          }
                        }}
                        onClick={() => onViewDetails && onViewDetails(transaction)}
                      >
                        <ListItemAvatar>
                          <Avatar 
                            sx={{ 
                              width: 56, 
                              height: 56, 
                              bgcolor: alpha(getStatusColor(transaction.status) === 'success' ? '#10b981' : 
                                            getStatusColor(transaction.status) === 'info' ? '#3b82f6' :
                                            getStatusColor(transaction.status) === 'warning' ? '#f59e0b' : '#ef4444', 0.1),
                              color: getStatusColor(transaction.status) === 'success' ? '#10b981' : 
                                     getStatusColor(transaction.status) === 'info' ? '#3b82f6' :
                                     getStatusColor(transaction.status) === 'warning' ? '#f59e0b' : '#ef4444',
                              transition: 'transform 0.3s ease',
                              border: `2px solid ${alpha(getStatusColor(transaction.status) === 'success' ? '#10b981' : 
                                                        getStatusColor(transaction.status) === 'info' ? '#3b82f6' :
                                                        getStatusColor(transaction.status) === 'warning' ? '#f59e0b' : '#ef4444', 0.2)}`,
                            }}
                          >
                            {getStatusIcon(transaction.status)}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Typography variant="h6" fontWeight="700">
                                {transaction.invoiceNumber || `TXN-${index + 1}`}
                              </Typography>
                              <Typography variant="h5" fontWeight="800" color="primary">
                                {transaction.currency} {transaction.amount?.toLocaleString()}
                              </Typography>
                            </Box>
                          }
                          secondary={
                            <Stack spacing={2} sx={{ mt: 2 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <BusinessIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                                <Typography variant="body2" fontWeight={600}>
                                  {transaction.vendor || 'Unknown Vendor'}
                                </Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <PersonIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                                <Typography variant="body2" color="text.secondary">
                                  {transaction.payerName || 'Unknown Payer'}
                                </Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <CalendarTodayIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                                  <Typography variant="caption" fontWeight={600} color="text.secondary">
                                    {formatDate(transaction.timestamp)}
                                  </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                  <Chip
                                    label={transaction.status || 'Unknown'}
                                    size="small"
                                    color={getStatusColor(transaction.status)}
                                    sx={{ fontWeight: 700 }}
                                  />
                                  {transaction.aiAnalysis?.riskScore >= 85 && (
                                    <Chip
                                      label="High Risk"
                                      size="small"
                                      color="error"
                                      sx={{ fontWeight: 700 }}
                                    />
                                  )}
                                </Box>
                              </Box>
                            </Stack>
                          }
                        />
                        <ListItemSecondaryAction>
                          <IconButton 
                            edge="end" 
                            size="large"
                            sx={{
                              bgcolor: 'rgba(0, 0, 0, 0.04)',
                              '&:hover': {
                                bgcolor: 'rgba(0, 0, 0, 0.08)',
                              }
                            }}
                          >
                            <ArrowForwardIcon />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    </ModernCard>
                  </FadeIn>
                ))}
            </List>
          )}
        </Box>

        {/* Pagination */}
        {filteredTransactions.length > 0 && (
          <Box sx={{ borderTop: 1, borderColor: 'divider', p: 2 }}>
            <TablePagination
              component="div"
              count={filteredTransactions.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25]}
              sx={{
                '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                  fontWeight: 600,
                }
              }}
            />
          </Box>
        )}

        {/* Actions */}
        <Box sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={() => {
              const dataStr = JSON.stringify(transactions, null, 2);
              const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
              const linkElement = document.createElement('a');
              linkElement.setAttribute('href', dataUri);
              linkElement.setAttribute('download', `transaction-history-${new Date().toISOString().split('T')[0]}.json`);
              linkElement.click();
            }}
            sx={{
              py: 2,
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
            Export Transaction History
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};

// Transaction Details Modal
const TransactionDetailsModal = ({ transaction, open, onClose }) => {
  if (!transaction) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'success';
      case 'Processing': return 'info';
      case 'Pending': return 'warning';
      case 'Failed':
      case 'Blocked':
      case 'Rejected': return 'error';
      default: return 'default';
    }
  };

  const getAIRecommendation = (aiAnalysis) => {
    if (!aiAnalysis) {
      return {
        title: 'No AI Analysis Available',
        description: 'This transaction was processed before AI analysis was implemented.',
        severity: 'info'
      };
    };
    
    if (aiAnalysis.recommendation && aiAnalysis.recommendation.severity) {
      return aiAnalysis.recommendation;
    };
    
    const riskScore = aiAnalysis.riskScore || 0;
    if (riskScore >= 85) {
      return {
        title: 'High Risk',
        description: 'Transaction was flagged as high risk',
        severity: 'error'
      };
    } else if (riskScore >= 70) {
      return {
        title: 'Medium Risk',
        description: 'Transaction had moderate risk factors',
        severity: 'warning'
      };
    } else if (riskScore >= 50) {
      return {
        title: 'Low Risk',
        description: 'Transaction had minimal risk factors',
        severity: 'info'
      };
    } else {
      return {
        title: 'Safe',
        description: 'Transaction was considered safe',
        severity: 'success'
      };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const aiAnalysis = transaction.aiAnalysis || {};
  const recommendation = getAIRecommendation(aiAnalysis);
  const riskScore = aiAnalysis.riskScore || 0;
  const findings = aiAnalysis.findings || [];
  const confidence = aiAnalysis.confidence || 0;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      TransitionComponent={Slide}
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
          <Typography variant="h4" fontWeight="800">
            Transaction Details
          </Typography>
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
            <CancelIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 4 }}>
        <Stack spacing={4}>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="h3" fontWeight="800" gutterBottom>
                {transaction.invoiceNumber || `TXN-${transaction.id?.slice(-8) || 'Unknown'}`}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {formatDate(transaction.timestamp || transaction.date)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Chip
                label={transaction.status || 'Unknown'}
                color={getStatusColor(transaction.status)}
                icon={transaction.status === 'Completed' ? <CheckCircleIcon /> : 
                      transaction.status === 'Processing' ? <UpdateIcon /> : <WarningIcon />}
                sx={{ fontWeight: 700 }}
              />
              {riskScore > 0 && (
                <Chip
                  label={`Risk: ${riskScore}/100`}
                  sx={{
                    fontWeight: 700,
                    bgcolor: riskScore >= 85 ? alpha('#ef4444', 0.1) : 
                             riskScore >= 70 ? alpha('#f59e0b', 0.1) : 
                             riskScore >= 50 ? alpha('#3b82f6', 0.1) : alpha('#10b981', 0.1),
                    color: riskScore >= 85 ? '#ef4444' : 
                           riskScore >= 70 ? '#f59e0b' : 
                           riskScore >= 50 ? '#3b82f6' : '#10b981',
                  }}
                />
              )}
            </Box>
          </Box>

          <Divider sx={{ borderColor: 'rgba(0, 0, 0, 0.08)' }} />

          {/* Basic Information */}
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Payer Information
              </Typography>
              <ModernCard hover={false}>
                <CardContent>
                  <Typography variant="h5" fontWeight="700" gutterBottom>
                    {transaction.payerName || 'Unknown Payer'}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {transaction.payerEmail || 'No email provided'}
                  </Typography>
                </CardContent>
              </ModernCard>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Vendor Information
              </Typography>
              <ModernCard hover={false}>
                <CardContent>
                  <Typography variant="h5" fontWeight="700" gutterBottom>
                    {transaction.vendor || 'Unknown Vendor'}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {transaction.vendorDetails?.email || transaction.vendorEmail || 'No email provided'}
                  </Typography>
                  {transaction.vendorDetails?.riskLevel && (
                    <Chip
                      label={transaction.vendorDetails.riskLevel}
                      sx={{ mt: 2, fontWeight: 700 }}
                      color={transaction.vendorDetails.riskLevel === 'High' ? 'error' : 
                             transaction.vendorDetails.riskLevel === 'Medium' ? 'warning' : 'success'}
                    />
                  )}
                </CardContent>
              </ModernCard>
            </Grid>
          </Grid>

          {/* Payment Details */}
          <Box>
            <Typography variant="h6" fontWeight="700" gutterBottom>
              Payment Details
            </Typography>
            <Grid container spacing={3}>
              {[
                { label: 'Amount', value: `${transaction.currency || 'USD'} ${transaction.amount?.toLocaleString() || '0.00'}`, size: 12, md: 3 },
                { label: 'Method', value: (transaction.paymentMethod || transaction.method || 'Unknown').replace('_', ' ').toUpperCase(), size: 6, md: 3 },
                { label: 'Invoice', value: transaction.invoiceNumber || 'N/A', size: 6, md: 3 },
                { label: 'Reference', value: transaction.referenceNumber || transaction.id || 'N/A', size: 6, md: 3 },
              ].map((detail, index) => (
                <Grid item xs={detail.size} md={detail.md} key={index}>
                  <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                    {detail.label}
                  </Typography>
                  <Typography variant="h6" fontWeight="700">
                    {detail.value}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* AI Analysis Section */}
          {(aiAnalysis.riskScore || findings.length > 0) ? (
            <>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                AI Analysis
              </Typography>
              <ModernCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
                    {riskScore > 0 ? (
                      <Box sx={{ textAlign: 'center' }}>
                        <RiskScoreDisplay score={riskScore} size={120} />
                      </Box>
                    ) : (
                      <Box sx={{ textAlign: 'center', p: 2 }}>
                        <AutoGraphIcon sx={{ fontSize: 60, color: 'grey.300' }} />
                        <Typography variant="caption" color="text.secondary">
                          No AI Score
                        </Typography>
                      </Box>
                    )}
                    <Box sx={{ flex: 1, ml: 4 }}>
                      <Alert 
                        severity={recommendation.severity}
                        sx={{ 
                          borderRadius: 3,
                          border: '1px solid',
                          borderColor: recommendation.severity === 'success' ? alpha('#10b981', 0.2) : 
                                     recommendation.severity === 'warning' ? alpha('#f59e0b', 0.2) : 
                                     recommendation.severity === 'error' ? alpha('#ef4444', 0.2) : alpha('#3b82f6', 0.2),
                        }}
                      >
                        <AlertTitle sx={{ fontWeight: 700 }}>{recommendation.title}</AlertTitle>
                        {recommendation.description}
                      </Alert>
                    </Box>
                  </Box>
                  
                  {confidence > 0 && (
                    <Box sx={{ mb: 4 }}>
                      <Typography variant="subtitle2" fontWeight="700" gutterBottom>
                        AI Confidence Level
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={confidence} 
                          sx={{ 
                            flex: 1, 
                            height: 12, 
                            borderRadius: 6,
                            bgcolor: alpha('#3b82f6', 0.1),
                            '& .MuiLinearProgress-bar': {
                              background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%)',
                              borderRadius: 6,
                            }
                          }}
                        />
                        <Typography variant="h5" fontWeight="800">
                          {confidence}%
                        </Typography>
                      </Box>
                    </Box>
                  )}

                  {findings.length > 0 && (
                    <Box>
                      <Typography variant="subtitle2" fontWeight="700" gutterBottom>
                        Key Findings
                      </Typography>
                      <Stack spacing={2}>
                        {findings.map((finding, index) => (
                          <Box
                            key={index}
                            sx={{
                              p: 2,
                              borderRadius: 2,
                              border: '1px solid',
                              borderColor: finding.severity === 'high' ? alpha('#ef4444', 0.2) : 
                                          finding.severity === 'medium' ? alpha('#f59e0b', 0.2) : alpha('#3b82f6', 0.2),
                              bgcolor: finding.severity === 'high' ? alpha('#ef4444', 0.05) : 
                                       finding.severity === 'medium' ? alpha('#f59e0b', 0.05) : alpha('#3b82f6', 0.05),
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              {finding.severity === 'high' ? (
                                <ErrorIcon color="error" />
                              ) : finding.severity === 'medium' ? (
                                <WarningIcon color="warning" />
                              ) : (
                                <InfoIcon color="info" />
                              )}
                              <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" fontWeight="600">
                                  {finding.title || `Finding ${index + 1}`}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {finding.description || 'No description available'}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  )}
                </CardContent>
              </ModernCard>
            </>
          ) : (
            <Alert severity="info" sx={{ borderRadius: 3 }}>
              <AlertTitle sx={{ fontWeight: 700 }}>Legacy Transaction</AlertTitle>
              This transaction was processed before AI analysis features were implemented.
            </Alert>
          )}

          {/* Description */}
          {transaction.description && (
            <>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Description
              </Typography>
              <Typography variant="body2" sx={{ 
                p: 3, 
                bgcolor: 'background.paper', 
                borderRadius: 3, 
                border: '1px solid', 
                borderColor: 'divider',
                lineHeight: 1.8,
              }}>
                {transaction.description}
              </Typography>
            </>
          )}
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
          startIcon={<FileCopyIcon />}
          onClick={() => {
            try {
              navigator.clipboard.writeText(JSON.stringify(transaction, null, 2));
              alert('Transaction details copied to clipboard!');
            } catch (error) {
              console.error('Failed to copy:', error);
              alert('Failed to copy details. Please try again.');
            }
          }}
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
          Copy Details
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// Payment Form Component with enhanced design
const PaymentForm = ({ formData, onChange, vendors, accounts, readOnly = false }) => {
  const theme = useTheme();

  return (
    <ModernCard gradient>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
          <Box sx={{
            width: 56,
            height: 56,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
          }}>
            <PaymentIcon sx={{ fontSize: 28, color: 'white' }} />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight="800" gutterBottom>
              New Payment Details
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', opacity: 0.9 }}>
              Enter payment information. AI will validate before submission.
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ 
          mb: 4, 
          borderColor: 'rgba(0, 0, 0, 0.06)',
          '&::before, &::after': {
            borderTop: '1px solid rgba(0, 0, 0, 0.06)',
          }
        }} />

        <Grid container spacing={4}>
          {/* Payer Information */}
          <Grid item xs={12}>
            <Typography variant="h6" fontWeight="700" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
              <PersonIcon /> Payer Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Payer Name"
                  value={formData.payerName}
                  onChange={(e) => onChange('payerName', e.target.value)}
                  fullWidth
                  required
                  disabled={readOnly}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: 3 }
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: 'rgba(255, 255, 255, 0.9)',
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Payer Email"
                  type="email"
                  value={formData.payerEmail}
                  onChange={(e) => onChange('payerEmail', e.target.value)}
                  fullWidth
                  required
                  disabled={readOnly}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: 3 }
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: 'rgba(255, 255, 255, 0.9)',
                    }
                  }}
                />
              </Grid>
            </Grid>
          </Grid>

          {/* Vendor Selection */}
          <Grid item xs={12}>
            <Typography variant="h6" fontWeight="700" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
              <BusinessIcon /> Vendor Information
            </Typography>
            <Autocomplete
              options={vendors}
              getOptionLabel={(option) => option.name}
              value={vendors.find(v => v.id === formData.vendorId) || null}
              onChange={(event, newValue) => onChange('vendorId', newValue?.id || '')}
              disabled={readOnly}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Vendor"
                  placeholder="Search vendors..."
                  required
                  disabled={readOnly}
                  InputProps={{
                    ...params.InputProps,
                    sx: { borderRadius: 3 },
                    startAdornment: (
                      <>
                        <InputAdornment position="start">
                          <BusinessIcon />
                        </InputAdornment>
                        {params.InputProps.startAdornment}
                      </>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: 'rgba(255, 255, 255, 0.9)',
                    }
                  }}
                />
              )}
              renderOption={(props, option) => (
                <MenuItem {...props} sx={{ py: 2, borderRadius: 2 }}>
                  <ListItemIcon>
                    <Avatar sx={{ 
                      width: 40, 
                      height: 40, 
                      bgcolor: alpha(option.color, 0.1), 
                      color: option.color,
                      fontWeight: 700,
                    }}>
                      {option.name.charAt(0)}
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText 
                    primary={
                      <Typography variant="body1" fontWeight="600">
                        {option.name}
                      </Typography>
                    } 
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                        <Chip 
                          label={option.riskLevel} 
                          size="small" 
                          sx={{ 
                            bgcolor: alpha(
                              option.riskLevel === 'Low' ? '#10b981' : 
                              option.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444', 0.1
                            ),
                            color: option.riskLevel === 'Low' ? '#10b981' : 
                                   option.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444',
                            fontWeight: 700,
                            border: '1px solid',
                            borderColor: alpha(
                              option.riskLevel === 'Low' ? '#10b981' : 
                              option.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444', 0.3
                            ),
                          }} 
                        />
                        <Typography variant="caption" color="text.secondary">
                          {option.category}
                        </Typography>
                      </Box>
                    }
                  />
                </MenuItem>
              )}
              PaperComponent={(props) => (
                <Paper 
                  {...props} 
                  sx={{ 
                    borderRadius: 3, 
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    marginTop: 1,
                  }}
                />
              )}
            />
          </Grid>

          {/* Invoice Details */}
          <Grid item xs={12}>
            <Typography variant="h6" fontWeight="700" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
              <DescriptionIcon /> Invoice Details
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Invoice Number"
                  value={formData.invoiceNumber}
                  onChange={(e) => onChange('invoiceNumber', e.target.value)}
                  fullWidth
                  required
                  disabled={readOnly}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <DescriptionIcon />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: 3 }
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: 'rgba(255, 255, 255, 0.9)',
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Invoice Date"
                  type="date"
                  value={formData.invoiceDate}
                  onChange={(e) => onChange('invoiceDate', e.target.value)}
                  fullWidth
                  required
                  disabled={readOnly}
                  InputLabelProps={{ shrink: true }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarTodayIcon />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: 3 }
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: 'rgba(255, 255, 255, 0.9)',
                    }
                  }}
                />
              </Grid>
            </Grid>
          </Grid>

          {/* Payment Amount */}
          <Grid item xs={12}>
            <Typography variant="h6" fontWeight="700" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
              <AttachMoneyIcon /> Payment Amount
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => onChange('amount', parseFloat(e.target.value) || 0)}
                  fullWidth
                  required
                  disabled={readOnly}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AttachMoneyIcon />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: 3 }
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: 'rgba(255, 255, 255, 0.9)',
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Currency</InputLabel>
                  <Select
                    value={formData.currency}
                    onChange={(e) => onChange('currency', e.target.value)}
                    label="Currency"
                    disabled={readOnly}
                    sx={{ 
                      borderRadius: 3,
                      '& .MuiOutlinedInput-root': {
                        background: 'rgba(255, 255, 255, 0.9)',
                      }
                    }}
                  >
                    <MenuItem value="USD">USD - US Dollar</MenuItem>
                    <MenuItem value="EUR">EUR - Euro</MenuItem>
                    <MenuItem value="GBP">GBP - British Pound</MenuItem>
                    <MenuItem value="JPY">JPY - Japanese Yen</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Grid>

          {/* Payment Method */}
          <Grid item xs={12}>
            <Typography variant="h6" fontWeight="700" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
              <CreditCardIcon /> Payment Method
            </Typography>
            <RadioGroup
              row
              value={formData.paymentMethod}
              onChange={(e) => onChange('paymentMethod', e.target.value)}
              sx={{ gap: 3 }}
            >
              {[
                { value: 'bank_transfer', label: 'Bank Transfer', icon: AccountBalanceIcon },
                { value: 'credit_card', label: 'Credit Card', icon: CreditCardIcon },
                { value: 'digital_wallet', label: 'Digital Wallet', icon: AccountBalanceWalletIcon },
              ].map((method) => (
                <ModernCard key={method.value} hover={false}>
                  <FormControlLabel
                    value={method.value}
                    control={<Radio disabled={readOnly} />}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2 }}>
                        <method.icon sx={{ fontSize: 24, color: formData.paymentMethod === method.value ? '#3b82f6' : 'text.secondary' }} />
                        <Typography variant="body1" fontWeight="600">
                          {method.label}
                        </Typography>
                      </Box>
                    }
                    sx={{ m: 0 }}
                  />
                </ModernCard>
              ))}
            </RadioGroup>
          </Grid>

          {/* Account Selection */}
          {formData.paymentMethod === 'bank_transfer' && (
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Bank Account</InputLabel>
                <Select
                  value={formData.accountId}
                  onChange={(e) => onChange('accountId', e.target.value)}
                  label="Bank Account"
                  disabled={readOnly}
                  sx={{ 
                    borderRadius: 3,
                    '& .MuiOutlinedInput-root': {
                      background: 'rgba(255, 255, 255, 0.9)',
                    }
                  }}
                >
                  {accounts.map(account => (
                    <MenuItem key={account.id} value={account.id}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <AccountBalanceIcon />
                        <Box>
                          <Typography variant="body1" fontWeight="600">{account.name}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            ****{account.last4} • {account.bankName}
                          </Typography>
                        </Box>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          )}

          {/* Description */}
          <Grid item xs={12}>
            <TextField
              label="Payment Description"
              value={formData.description}
              onChange={(e) => onChange('description', e.target.value)}
              multiline
              rows={4}
              fullWidth
              disabled={readOnly}
              placeholder="Describe the purpose of this payment..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <NotesIcon />
                  </InputAdornment>
                ),
                sx: { borderRadius: 3 }
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  background: 'rgba(255, 255, 255, 0.9)',
                }
              }}
            />
          </Grid>

          {/* Attachment */}
          {!readOnly && (
            <Grid item xs={12}>
              <Button
                variant="outlined"
                startIcon={<AttachFileIcon />}
                component="label"
                fullWidth
                disabled={readOnly}
                sx={{
                  py: 2,
                  borderRadius: 3,
                  borderWidth: 2,
                  borderColor: 'rgba(0, 0, 0, 0.1)',
                  fontWeight: 700,
                  '&:hover': {
                    borderWidth: 2,
                    borderColor: 'primary.main',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Attach Invoice Document
                <input
                  type="file"
                  hidden
                  onChange={(e) => onChange('attachment', e.target.files[0])}
                />
              </Button>
              <FormHelperText sx={{ mt: 1, fontWeight: 600 }}>
                Upload PDF, JPG, or PNG files (Max 10MB)
              </FormHelperText>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </ModernCard>
  );
};

// Duplicate Detection Panel with enhanced design
const DuplicateDetectionPanel = ({ duplicates, onProceed, onCancel }) => {
  const [proceedAnyway, setProceedAnyway] = useState(false);

  if (!duplicates || duplicates.length === 0) return null;

  return (
    <FadeIn>
      <ModernCard sx={{ 
        borderColor: alpha('#f59e0b', 0.3),
        background: `linear-gradient(135deg, ${alpha('#f59e0b', 0.05)} 0%, ${alpha('#f59e0b', 0.01)} 100%)`,
      }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3, mb: 4 }}>
            <Box sx={{
              width: 56,
              height: 56,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(245, 158, 11, 0.3)',
            }}>
              <WarningIcon sx={{ fontSize: 28, color: 'white' }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" fontWeight="800" color="warning.main" gutterBottom>
                ⚠️ Duplicate Payment Detected
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', opacity: 0.9 }}>
                AI found similar payments in the system. Review before proceeding.
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ 
            mb: 4, 
            borderColor: 'rgba(0, 0, 0, 0.06)',
          }} />

          {/* Duplicate Transactions */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight="700" gutterBottom>
              Similar Payments Found
            </Typography>
            <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 3 }}>
              <Table>
                <TableHead sx={{ bgcolor: alpha('#f59e0b', 0.05) }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Invoice #</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Vendor</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700 }}>Amount</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {duplicates.map((dup, index) => (
                    <TableRow key={index} hover>
                      <TableCell>
                        <Typography variant="body1" fontWeight="600">{dup.invoiceNumber}</Typography>
                      </TableCell>
                      <TableCell>{dup.vendor}</TableCell>
                      <TableCell align="right">
                        <Typography variant="body1" fontWeight="700" color="primary">
                          ${dup.amount.toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell>{new Date(dup.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Chip
                          label={dup.status}
                          size="medium"
                          color={dup.status === 'Paid' ? 'success' : 'warning'}
                          sx={{ fontWeight: 700 }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Action */}
          <Box sx={{ p: 3, bgcolor: 'rgba(255, 255, 255, 0.9)', borderRadius: 3, border: '1px solid', borderColor: 'rgba(0, 0, 0, 0.1)' }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={proceedAnyway}
                  onChange={(e) => setProceedAnyway(e.target.checked)}
                  color="warning"
                  sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
                />
              }
              label={
                <Typography variant="body1" fontWeight="600">
                  I confirm this is not a duplicate payment and wish to proceed
                </Typography>
              }
            />
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 3, mt: 4 }}>
            <Button
              variant="outlined"
              onClick={onCancel}
              startIcon={<CancelIcon />}
              sx={{ 
                flex: 1,
                py: 2,
                borderRadius: 3,
                borderWidth: 2,
                fontWeight: 700,
                '&:hover': {
                  borderWidth: 2,
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Cancel Payment
            </Button>
            <Button
              variant="contained"
              color="warning"
              onClick={() => onProceed(proceedAnyway)}
              disabled={!proceedAnyway}
              startIcon={<WarningIcon />}
              sx={{ 
                flex: 1,
                py: 2,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                fontWeight: 700,
                '&:hover': {
                  background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 32px rgba(245, 158, 11, 0.4)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Proceed Anyway
            </Button>
          </Box>
        </CardContent>
      </ModernCard>
    </FadeIn>
  );
};

// Historical Transactions Panel
const HistoricalTransactionsPanel = ({ transactions, vendorId }) => {
  const filteredTransactions = transactions.filter(tx => tx.vendorId === vendorId);
  
  if (!vendorId || filteredTransactions.length === 0) return null;

  return (
    <ModernCard>
      <CardContent sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <HistoryIcon /> Historical Payments to this Vendor
        </Typography>
        
        <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
          Previous transactions with this vendor for reference
        </Typography>

        <Divider sx={{ mb: 4 }} />

        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Invoice</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Amount</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Method</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTransactions.slice(0, 5).map((tx, index) => (
                <TableRow key={index} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight="600">
                      {new Date(tx.date).toLocaleDateString()}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1" fontWeight="600">{tx.invoiceNumber}</Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="body1" fontWeight="700" color="primary">
                      ${tx.amount.toLocaleString()}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={tx.status}
                      size="medium"
                      color={tx.status === 'Paid' ? 'success' : 
                             tx.status === 'Pending' ? 'warning' : 'error'}
                      sx={{ fontWeight: 700 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="600">{tx.method}</Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {filteredTransactions.length > 5 && (
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button 
              size="large" 
              variant="text" 
              endIcon={<ExpandMoreIcon />}
              sx={{ fontWeight: 700 }}
            >
              Show {filteredTransactions.length - 5} more transactions
            </Button>
          </Box>
        )}
      </CardContent>
    </ModernCard>
  );
};

// Payment Summary Component
const PaymentSummary = ({ formData, vendors, accounts, onEdit }) => {
  const selectedVendor = vendors.find(v => v.id === formData.vendorId);
  const selectedAccount = accounts.find(a => a.id === formData.accountId);

  return (
    <ModernCard gradient>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
          <Typography variant="h5" fontWeight="800" sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <ReceiptLongIcon /> Payment Summary
          </Typography>
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={onEdit}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
              borderWidth: 2,
              fontWeight: 700,
              '&:hover': {
                borderWidth: 2,
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Edit Details
          </Button>
        </Box>

        <Divider sx={{ mb: 4 }} />

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Payer Information
              </Typography>
              <ModernCard hover={false}>
                <CardContent>
                  <Typography variant="h5" fontWeight="800" gutterBottom>
                    {formData.payerName}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {formData.payerEmail}
                  </Typography>
                </CardContent>
              </ModernCard>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Vendor Information
              </Typography>
              {selectedVendor && (
                <ModernCard hover={false}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 2 }}>
                      <Avatar sx={{ 
                        width: 56, 
                        height: 56, 
                        bgcolor: alpha(selectedVendor.color, 0.1), 
                        color: selectedVendor.color,
                        fontWeight: 800,
                        fontSize: 20,
                      }}>
                        {selectedVendor.name.charAt(0)}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h5" fontWeight="800">{selectedVendor.name}</Typography>
                        <Typography variant="body2" color="text.secondary">{selectedVendor.category}</Typography>
                      </Box>
                      <Chip
                        label={selectedVendor.riskLevel}
                        size="medium"
                        sx={{
                          bgcolor: alpha(
                            selectedVendor.riskLevel === 'Low' ? '#10b981' : 
                            selectedVendor.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444', 0.1
                          ),
                          color: selectedVendor.riskLevel === 'Low' ? '#10b981' : 
                                 selectedVendor.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444',
                          fontWeight: 800,
                          border: '2px solid',
                          borderColor: alpha(
                            selectedVendor.riskLevel === 'Low' ? '#10b981' : 
                            selectedVendor.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444', 0.3
                          ),
                        }}
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary">{selectedVendor.email}</Typography>
                  </CardContent>
                </ModernCard>
              )}
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" fontWeight="700" gutterBottom>
                Payment Details
              </Typography>
              <ModernCard hover={false}>
                <CardContent>
                  <Grid container spacing={3}>
                    <Grid item xs={6}>
                      <Typography variant="caption" fontWeight="700" color="text.secondary">Invoice #</Typography>
                      <Typography variant="h6" fontWeight="800">{formData.invoiceNumber}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" fontWeight="700" color="text.secondary">Date</Typography>
                      <Typography variant="h6" fontWeight="600">{formData.invoiceDate}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" fontWeight="700" color="text.secondary">Amount</Typography>
                      <Typography variant="h2" fontWeight="800" color="primary" sx={{ mt: 1 }}>
                        {formData.currency} {formData.amount.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        })}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" fontWeight="700" color="text.secondary">Method</Typography>
                      <Chip
                        label={formData.paymentMethod.replace('_', ' ').toUpperCase()}
                        sx={{ 
                          mt: 1, 
                          fontWeight: 800,
                          px: 2,
                          py: 1,
                        }}
                        icon={formData.paymentMethod === 'bank_transfer' ? <AccountBalanceIcon /> :
                              formData.paymentMethod === 'credit_card' ? <CreditCardIcon /> : <AccountBalanceWalletIcon />}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </ModernCard>
            </Box>

            {selectedAccount && (
              <Box>
                <Typography variant="h6" fontWeight="700" gutterBottom>
                  Bank Account
                </Typography>
                <ModernCard hover={false}>
                  <CardContent>
                    <Typography variant="h5" fontWeight="800" gutterBottom>
                      {selectedAccount.name}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">****{selectedAccount.last4}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {selectedAccount.bankName}
                    </Typography>
                  </CardContent>
                </ModernCard>
              </Box>
            )}
          </Grid>
        </Grid>

        {formData.description && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" fontWeight="700" gutterBottom>
              Description
            </Typography>
            <Typography variant="body1" sx={{ 
              p: 3, 
              bgcolor: 'rgba(255, 255, 255, 0.9)', 
              borderRadius: 3, 
              border: '1px solid', 
              borderColor: 'rgba(0, 0, 0, 0.1)',
              lineHeight: 1.8,
            }}>
              {formData.description}
            </Typography>
          </Box>
        )}
      </CardContent>
    </ModernCard>
  );
};

// Main New Payment Component
const NewPayment = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [step, setStep] = useState(0);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [duplicates, setDuplicates] = useState([]);
  const [showDuplicateWarning, setShowDuplicateWarning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [showTransactionDetails, setShowTransactionDetails] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [savedTransactions, setSavedTransactions] = useState([]);

  // Mock data
  const [vendors] = useState([
    { id: 1, name: 'Amazon Web Services', email: 'aws-billing@amazon.com', category: 'Cloud Services', riskLevel: 'Low', color: '#3b82f6' },
    { id: 2, name: 'Microsoft Azure', email: 'azure-billing@microsoft.com', category: 'Cloud Services', riskLevel: 'Low', color: '#0089D6' },
    { id: 3, name: 'Google Cloud Platform', email: 'gcp-billing@google.com', category: 'Cloud Services', riskLevel: 'Low', color: '#4285F4' },
    { id: 4, name: 'Salesforce', email: 'billing@salesforce.com', category: 'CRM Software', riskLevel: 'Low', color: '#00A1E0' },
    { id: 5, name: 'Adobe Creative Cloud', email: 'billing@adobe.com', category: 'Software Subscriptions', riskLevel: 'Low', color: '#FF0000' },
    { id: 6, name: 'Zoom Enterprise', email: 'billing@zoom.us', category: 'Communication Tools', riskLevel: 'Low', color: '#2D8CFF' },
    { id: 7, name: 'Suspicious Vendor Corp', email: 'info@suspicious-vendor.com', category: 'Consulting', riskLevel: 'High', color: '#ef4444' },
    { id: 8, name: 'New Partner Inc', email: 'accounts@newpartner.com', category: 'Marketing Services', riskLevel: 'Medium', color: '#f59e0b' },
  ]);

  const [accounts] = useState([
    { id: 1, name: 'Primary Business Account', last4: '1234', bankName: 'Chase Bank' },
    { id: 2, name: 'Operations Account', last4: '5678', bankName: 'Bank of America' },
    { id: 3, name: 'Credit Card Account', last4: '9012', bankName: 'American Express' },
  ]);

  const [historicalTransactions] = useState([
    { id: 1, vendorId: 1, invoiceNumber: 'INV-2024-001', amount: 2500.00, date: '2024-01-15', status: 'Paid', method: 'Bank Transfer', vendor: 'Amazon Web Services' },
    { id: 2, vendorId: 1, invoiceNumber: 'INV-2024-002', amount: 3200.00, date: '2024-02-01', status: 'Paid', method: 'Credit Card', vendor: 'Amazon Web Services' },
    { id: 3, vendorId: 2, invoiceNumber: 'INV-AZ-001', amount: 1500.00, date: '2024-01-20', status: 'Paid', method: 'Bank Transfer', vendor: 'Microsoft Azure' },
    { id: 4, vendorId: 3, invoiceNumber: 'INV-GCP-001', amount: 4200.00, date: '2024-02-05', status: 'Pending', method: 'Digital Wallet', vendor: 'Google Cloud Platform' },
    { id: 5, vendorId: 7, invoiceNumber: 'INV-SUS-001', amount: 5000.00, date: '2024-01-10', status: 'Blocked', method: 'Bank Transfer', vendor: 'Suspicious Vendor Corp' },
    { id: 6, vendorId: 1, invoiceNumber: 'INV-2024-003', amount: 2800.00, date: '2024-02-10', status: 'Paid', method: 'Bank Transfer', vendor: 'Amazon Web Services' },
  ]);

  // Form state
  const [formData, setFormData] = useState({
    payerName: 'John Smith',
    payerEmail: 'john.smith@company.com',
    vendorId: '',
    invoiceNumber: '',
    invoiceDate: new Date().toISOString().split('T')[0],
    amount: 0,
    currency: 'USD',
    paymentMethod: 'bank_transfer',
    accountId: accounts[0]?.id || '',
    description: '',
    attachment: null,
  });

  // Load saved transactions on component mount
  useEffect(() => {
    loadSavedTransactions();
  }, []);

  const loadSavedTransactions = () => {
    try {
      const storedData = localStorage.getItem('aiPaymentTransactions');
      if (storedData) {
        const parsed = JSON.parse(storedData);
        if (Array.isArray(parsed)) {
          setSavedTransactions(parsed);
        }
      }
    } catch (error) {
      console.error('Error loading transactions:', error);
    }
  };

  // Combine saved transactions with historical ones for display
  const allTransactions = [
    ...historicalTransactions.map(tx => ({
      ...tx,
      id: `HIST-${tx.id}`,
      payerName: 'System User',
      payerEmail: 'system@company.com',
      currency: 'USD',
      aiAnalysis: { riskScore: tx.status === 'Blocked' ? 90 : 30 },
      status: tx.status === 'Paid' ? 'Completed' : tx.status === 'Pending' ? 'Processing' : 'Failed',
    })),
    ...savedTransactions
  ].sort((a, b) => new Date(b.timestamp || b.date) - new Date(a.timestamp || a.date));

  const steps = ['Enter Details', 'Review & AI Analysis', 'Confirmation'];

  // Validation function
  const validateForm = () => {
    const errors = [];
    
    if (!formData.vendorId) errors.push('Please select a vendor');
    if (!formData.invoiceNumber) errors.push('Invoice number is required');
    if (!formData.amount || formData.amount <= 0) errors.push('Amount must be greater than 0');
    if (!formData.payerName) errors.push('Payer name is required');
    if (!formData.payerEmail) errors.push('Payer email is required');
    if (formData.paymentMethod === 'bank_transfer' && !formData.accountId) errors.push('Please select a bank account');
    
    return errors;
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const simulateAIAnalysis = () => {
    setLoading(true);
    setError(null);
    
    // Validate form before analysis
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setError(`Please fix the following errors: ${validationErrors.join(', ')}`);
      setLoading(false);
      return;
    }
    
    // Simulate AI analysis with delay
    setTimeout(() => {
      try {
        const vendor = vendors.find(v => v.id === formData.vendorId);
        const vendorTransactions = historicalTransactions.filter(tx => tx.vendorId === formData.vendorId);
        
        // Calculate risk score based on various factors
        let riskScore = 50; // Base score
        const findings = [];
        
        // Vendor risk
        if (vendor) {
          if (vendor.riskLevel === 'High') {
            riskScore += 35;
            findings.push({
              title: 'High-risk Vendor',
              description: 'This vendor has been flagged for suspicious activities in the past',
              severity: 'high'
            });
          } else if (vendor.riskLevel === 'Medium') {
            riskScore += 20;
            findings.push({
              title: 'Medium-risk Vendor',
              description: 'Limited transaction history with this vendor',
              severity: 'medium'
            });
          }
        }

        // Amount check
        if (formData.amount > 10000) {
          riskScore += 15;
          findings.push({
            title: 'High Amount Transaction',
            description: `Payment amount (${formData.currency} ${formData.amount}) exceeds normal threshold`,
            severity: 'medium'
          });
        }

        // Invoice number pattern check (simulate duplicate detection)
        const existingInvoice = historicalTransactions.find(tx => 
          tx.invoiceNumber === formData.invoiceNumber
        );
        
        if (existingInvoice) {
          riskScore += 40;
          setDuplicates([existingInvoice]);
          setShowDuplicateWarning(true);
          findings.push({
            title: 'Duplicate Invoice Detected',
            description: `Invoice ${formData.invoiceNumber} was already processed on ${new Date(existingInvoice.date).toLocaleDateString()}`,
            severity: 'high'
          });
        }

        // Check for similar recent transactions
        const similarTransactions = historicalTransactions.filter(tx => 
          tx.vendorId === formData.vendorId && 
          Math.abs(tx.amount - formData.amount) / tx.amount < 0.1 && // Within 10% of amount
          tx.status === 'Paid'
        ).slice(0, 3);

        if (similarTransactions.length > 0 && !existingInvoice) {
          riskScore += 10;
          setDuplicates(similarTransactions);
          setShowDuplicateWarning(true);
          findings.push({
            title: 'Similar Payments Found',
            description: `Found ${similarTransactions.length} similar payments to this vendor`,
            severity: 'medium'
          });
        }

        // New vendor check
        if (vendor && vendorTransactions.length === 0) {
          riskScore += 15;
          findings.push({
            title: 'New Vendor',
            description: 'First payment to this vendor. Consider additional verification.',
            severity: 'medium'
          });
        }

        // Cap risk score at 100
        riskScore = Math.min(100, Math.max(0, riskScore));

        // Generate recommendation
        let recommendation;
        if (riskScore >= 85) {
          recommendation = {
            title: 'High Risk - Immediate Review Required',
            description: 'Multiple high-risk factors detected. Recommend detailed investigation before proceeding.',
            severity: 'error'
          };
        } else if (riskScore >= 70) {
          recommendation = {
            title: 'Medium Risk - Review Recommended',
            description: 'Some risk factors present. Review vendor documentation and transaction details.',
            severity: 'warning'
          };
        } else if (riskScore >= 50) {
          recommendation = {
            title: 'Low Risk - Proceed with Caution',
            description: 'Minimal risk detected. Standard verification procedures recommended.',
            severity: 'info'
          };
        } else {
          recommendation = {
            title: 'Safe Transaction',
            description: 'No significant risks detected. Transaction appears legitimate.',
            severity: 'success'
          };
        }

        const analysis = {
          riskScore: Math.round(riskScore),
          confidence: 85 + Math.floor(Math.random() * 15), // 85-99%
          findings: findings.length > 0 ? findings : [{
            title: 'No Issues Found',
            description: 'Transaction appears legitimate with no detected anomalies',
            severity: 'low'
          }],
          recommendation,
          timestamp: new Date().toISOString(),
        };

        setAiAnalysis(analysis);
        setStep(1); // Move to review step
        setLoading(false);
      } catch (err) {
        setError('Failed to analyze payment. Please try again.');
        setLoading(false);
      }
    }, 1500);
  };

  const handleProceedWithDuplicates = (confirmed) => {
    if (confirmed) {
      setShowDuplicateWarning(false);
      setSnackbar({
        open: true,
        message: 'Proceeding with payment despite duplicate warning',
        severity: 'warning'
      });
    } else {
      // Reset form
      setFormData(prev => ({ ...prev, invoiceNumber: '' }));
      setDuplicates([]);
      setShowDuplicateWarning(false);
      setSnackbar({
        open: true,
        message: 'Payment cancelled. Please verify invoice number.',
        severity: 'info'
      });
    }
  };

  const handleSubmitPayment = () => {
    // Check for duplicate warning
    if (showDuplicateWarning && duplicates.length > 0) {
      setSnackbar({
        open: true,
        message: 'Please confirm duplicate warning before proceeding',
        severity: 'warning'
      });
      return;
    }

    // Validate form again before submission
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setSnackbar({
        open: true,
        message: `Please fix errors: ${validationErrors.join(', ')}`,
        severity: 'error'
      });
      return;
    }

    // Validate AI analysis exists
    if (!aiAnalysis) {
      setSnackbar({
        open: true,
        message: 'Please run AI analysis before submitting payment',
        severity: 'error'
      });
      return;
    }

    setSubmitting(true);
    setError(null);
    
    // Simulate API call with success
    setTimeout(() => {
      try {
        // Safely get transactions from localStorage with proper error handling
        let savedTransactions = [];
        try {
          const storedData = localStorage.getItem('aiPaymentTransactions');
          if (storedData) {
            const parsed = JSON.parse(storedData);
            // Ensure it's an array
            if (Array.isArray(parsed)) {
              savedTransactions = parsed;
            } else {
              // If it's not an array, reset to empty array
              console.warn('Stored transactions data is not an array, resetting...');
              savedTransactions = [];
            }
          }
        } catch (storageError) {
          console.error('Error reading from localStorage:', storageError);
          savedTransactions = [];
        }
        
        // Check if this invoice already exists in saved transactions
        const existingTransaction = savedTransactions.find(
          tx => tx.invoiceNumber === formData.invoiceNumber
        );
        
        if (existingTransaction) {
          setSnackbar({
            open: true,
            message: `Invoice ${formData.invoiceNumber} already exists in the system`,
            severity: 'error'
          });
          setSubmitting(false);
          return;
        }
        
        // Create new transaction
        const newTransaction = {
          id: `TXN-${Date.now()}`,
          ...formData,
          vendor: vendors.find(v => v.id === formData.vendorId)?.name || 'Unknown',
          vendorDetails: vendors.find(v => v.id === formData.vendorId),
          status: 'Processing',
          aiAnalysis,
          timestamp: new Date().toISOString(),
          submittedBy: 'Current User',
          referenceNumber: `REF-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        };
        
        // Add to saved transactions
        savedTransactions.push(newTransaction);
        
        // Save back to localStorage with error handling
        try {
          localStorage.setItem('aiPaymentTransactions', JSON.stringify(savedTransactions));
          setSavedTransactions(savedTransactions); // Update state
        } catch (storageError) {
          console.error('Error saving to localStorage:', storageError);
          setSnackbar({
            open: true,
            message: 'Payment submitted but could not save to history',
            severity: 'warning'
          });
        }
        
        setSubmitting(false);
        setStep(2); // Success step
        setSnackbar({
          open: true,
          message: 'Payment submitted successfully! Processing...',
          severity: 'success'
        });
      } catch (err) {
        console.error('Payment submission error:', err);
        setSubmitting(false);
        setSnackbar({
          open: true,
          message: err.message || 'Failed to submit payment. Please try again.',
          severity: 'error'
        });
      }
    }, 2000);
  };

  const handleViewTransactionDetails = (transaction) => {
    setSelectedTransaction(transaction);
    setShowTransactionDetails(true);
    setShowHistory(false);
  };

  const handleReset = () => {
    setFormData({
      payerName: 'John Smith',
      payerEmail: 'john.smith@company.com',
      vendorId: '',
      invoiceNumber: '',
      invoiceDate: new Date().toISOString().split('T')[0],
      amount: 0,
      currency: 'USD',
      paymentMethod: 'bank_transfer',
      accountId: accounts[0]?.id || '',
      description: '',
      attachment: null,
    });
    setAiAnalysis(null);
    setDuplicates([]);
    setShowDuplicateWarning(false);
    setStep(0);
    setEditMode(false);
    setError(null);
  };

  // Loading State Component
  const LoadingState = () => (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '60vh' 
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
      <Typography variant="h4" fontWeight="800" gutterBottom>
        Analyzing Payment with AI
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Checking for duplicates, fraud risks, and validating payment details...
      </Typography>
    </Box>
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
                  <RocketLaunchIcon sx={{ fontSize: 40 }} />
                  <Typography variant="h3" fontWeight="800">
                    New Payment Transaction
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600 }}>
                  AI-powered pre-payment validation and fraud detection system
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  startIcon={<HistoryIcon />}
                  onClick={() => setShowHistory(true)}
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
                  Transaction History
                  <Badge 
                    badgeContent={allTransactions.length} 
                    color="primary" 
                    sx={{ ml: 2 }}
                  />
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  startIcon={<RestoreIcon />}
                  onClick={handleReset}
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
                  Start Over
                </Button>
              </Box>
            </Box>

            {/* Breadcrumbs */}
            <Breadcrumbs sx={{ color: 'white', '& .MuiLink-root': { color: 'rgba(255, 255, 255, 0.8)' } }}>
              <Link href="#" underline="hover" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <PaymentIcon /> Payments
              </Link>
              <Typography color="white" sx={{ fontWeight: 700 }}>New Payment</Typography>
            </Breadcrumbs>
          </Container>
        </Box>
      </FadeIn>

      {/* Main Content */}
      <Container maxWidth="2xl">
        {/* Progress Stepper */}
        <FadeIn delay={200}>
          <ModernCard sx={{ mb: 4 }}>
            <CardContent sx={{ p: 4 }}>
              <Stepper activeStep={step} alternativeLabel sx={{ mb: 2 }}>
                {steps.map((label, index) => (
                  <Step key={label}>
                    <StepLabel
                      StepIconProps={{
                        sx: {
                          width: 48,
                          height: 48,
                          '&.Mui-completed': { 
                            color: 'white',
                            bgcolor: '#10b981',
                          },
                          '&.Mui-active': { 
                            color: 'black',
                            // bgcolor: 'primary.main',
                          },
                          '&.Mui-disabled': {
                            bgcolor: 'rgba(0, 0, 0, 0.04)',
                            color: 'text.secondary',
                          }
                        }
                      }}
                    >
                      <Typography variant="h6" fontWeight="700">{label}</Typography>
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
              <Typography variant="body2" color="text.secondary" align="center">
                {step === 0 && 'Enter payment details and validate with AI'}
                {step === 1 && 'Review AI analysis and confirm payment'}
                {step === 2 && 'Payment submitted successfully'}
              </Typography>
            </CardContent>
          </ModernCard>
        </FadeIn>

        {/* Error Alert */}
        {error && (
          <FadeIn>
            <Alert 
              severity="error" 
              sx={{ mb: 4, borderRadius: 3 }}
              action={
                <Button color="inherit" size="small" onClick={simulateAIAnalysis}>
                  Retry
                </Button>
              }
            >
              <AlertTitle sx={{ fontWeight: 700 }}>Analysis Error</AlertTitle>
              {error}
            </Alert>
          </FadeIn>
        )}

        {/* Loading State */}
        {loading && <LoadingState />}

        {/* Main Content */}
        {!loading && (
          <>
            {step === 0 && (
              <StaggerContainer stagger={100}>
                <Grid container spacing={4}>
                  {/* Left Column - Payment Form */}
                  <Grid item xs={12} lg={8}>
                    <PaymentForm
                      formData={formData}
                      onChange={handleFormChange}
                      vendors={vendors}
                      accounts={accounts}
                    />
                    
                    {/* Historical Transactions */}
                    <Box sx={{ mt: 4 }}>
                      <HistoricalTransactionsPanel 
                        transactions={historicalTransactions}
                        vendorId={formData.vendorId}
                      />
                    </Box>
                  </Grid>

                  {/* Right Column - AI Analysis */}
                  <Grid item xs={12} lg={4}>
                    <AIAnalysisPanel
                      analysis={aiAnalysis}
                      onAnalyze={simulateAIAnalysis}
                      disabled={!formData.vendorId || !formData.invoiceNumber || !formData.amount || formData.amount <= 0}
                      loading={loading}
                    />
                    
                    {/* Action Button */}
                    <Box sx={{ mt: 4 }}>
                      <ModernCard>
                        <CardContent sx={{ p: 4 }}>
                          <Typography variant="h6" fontWeight="800" gutterBottom>
                            Ready to Validate?
                          </Typography>
                          <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
                            Click below to run AI analysis and check for duplicates or fraud risks before proceeding.
                          </Typography>
                          <Button
                            variant="contained"
                            size="large"
                            fullWidth
                            onClick={simulateAIAnalysis}
                            disabled={!formData.vendorId || !formData.invoiceNumber || !formData.amount || formData.amount <= 0}
                            startIcon={<AutoGraphIcon />}
                            sx={{
                              py: 2,
                              borderRadius: 3,
                              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                              fontWeight: 800,
                              fontSize: '1.1rem',
                              '&:hover': {
                                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                                transform: 'translateY(-4px)',
                                boxShadow: '0 16px 48px rgba(59, 130, 246, 0.4)',
                              },
                              transition: 'all 0.3s ease',
                            }}
                          >
                            Validate with AI
                          </Button>
                          {(!formData.vendorId || !formData.invoiceNumber || !formData.amount || formData.amount <= 0) && (
                            <Alert severity="info" sx={{ mt: 3, borderRadius: 3 }}>
                              Please fill all required fields to enable AI validation
                            </Alert>
                          )}
                        </CardContent>
                      </ModernCard>
                    </Box>
                  </Grid>
                </Grid>
              </StaggerContainer>
            )}

            {step === 1 && (
              <StaggerContainer stagger={100}>
                <Stack spacing={4}>
                  {/* Duplicate Warning */}
                  {showDuplicateWarning && (
                    <DuplicateDetectionPanel
                      duplicates={duplicates}
                      onProceed={(confirmed) => handleProceedWithDuplicates(confirmed)}
                      onCancel={() => handleProceedWithDuplicates(false)}
                    />
                  )}

                  {/* Payment Summary & AI Analysis */}
                  <Grid container spacing={4}>
                    <Grid item xs={12} lg={editMode ? 12 : 8}>
                      {editMode ? (
                        <PaymentForm
                          formData={formData}
                          onChange={handleFormChange}
                          vendors={vendors}
                          accounts={accounts}
                        />
                      ) : (
                        <PaymentSummary
                          formData={formData}
                          vendors={vendors}
                          accounts={accounts}
                          onEdit={() => setEditMode(true)}
                        />
                      )}
                    </Grid>
                    
                    <Grid item xs={12} lg={4}>
                      {aiAnalysis && (
                        <ModernCard gradient>
                          <CardContent sx={{ p: 4 }}>
                            <Typography variant="h5" fontWeight="800" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                              <SecurityIcon /> AI Safety Decision
                            </Typography>
                            
                            <Divider sx={{ mb: 4 }} />
                            
                            <Box sx={{ textAlign: 'center', mb: 4 }}>
                              <RiskScoreDisplay score={aiAnalysis.riskScore} size={140} />
                            </Box>
                            
                            <Box sx={{ mb: 4 }}>
                              <Typography variant="h6" fontWeight="700" gutterBottom>
                                Final Decision
                              </Typography>
                              <Alert 
                                severity={aiAnalysis.recommendation.severity}
                                icon={aiAnalysis.recommendation.severity === 'success' ? <CheckCircleIcon /> : 
                                      aiAnalysis.recommendation.severity === 'warning' ? <WarningIcon /> : <ErrorIcon />}
                                sx={{ 
                                  borderRadius: 3,
                                  border: '1px solid',
                                  borderColor: aiAnalysis.recommendation.severity === 'success' ? alpha('#10b981', 0.2) : 
                                             aiAnalysis.recommendation.severity === 'warning' ? alpha('#f59e0b', 0.2) : 
                                             aiAnalysis.recommendation.severity === 'error' ? alpha('#ef4444', 0.2) : alpha('#3b82f6', 0.2),
                                }}
                              >
                                <AlertTitle sx={{ fontWeight: 700 }}>{aiAnalysis.recommendation.title}</AlertTitle>
                                {aiAnalysis.recommendation.description}
                              </Alert>
                            </Box>
                            
                            <Box sx={{ p: 3, bgcolor: alpha('#3b82f6', 0.05), borderRadius: 3, border: '1px solid', borderColor: alpha('#3b82f6', 0.1) }}>
                              <Typography variant="subtitle2" fontWeight="700" gutterBottom sx={{ color: 'text.secondary' }}>
                                Analysis Confidence
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                <LinearProgress 
                                  variant="determinate" 
                                  value={aiAnalysis.confidence} 
                                  sx={{ 
                                    flex: 1, 
                                    height: 12, 
                                    borderRadius: 6,
                                    bgcolor: alpha('#3b82f6', 0.1),
                                    '& .MuiLinearProgress-bar': {
                                      background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%)',
                                      borderRadius: 6,
                                    }
                                  }}
                                />
                                <Typography variant="h5" fontWeight="800">
                                  {aiAnalysis.confidence}%
                                </Typography>
                              </Box>
                            </Box>
                          </CardContent>
                        </ModernCard>
                      )}
                      
                      {/* Submit Button */}
                      <Box sx={{ mt: 4 }}>
                        <ModernCard>
                          <CardContent sx={{ p: 4 }}>
                            <Typography variant="h6" fontWeight="800" gutterBottom>
                              Ready to Submit?
                            </Typography>
                            
                            {showDuplicateWarning && duplicates.length > 0 ? (
                              <Alert severity="warning" sx={{ mb: 3, borderRadius: 3 }}>
                                <AlertTitle sx={{ fontWeight: 700 }}>Duplicate Warning</AlertTitle>
                                Please resolve duplicate warning before proceeding
                              </Alert>
                            ) : null}
                            
                            <Button
                              variant="contained"
                              color={aiAnalysis?.riskScore >= 85 ? "warning" : aiAnalysis?.riskScore >= 70 ? "info" : "success"}
                              size="large"
                              fullWidth
                              onClick={handleSubmitPayment}
                              disabled={submitting || (showDuplicateWarning && duplicates.length > 0) || !aiAnalysis}
                              startIcon={submitting ? <CircularProgress size={24} /> : <SendIcon />}
                              sx={{
                                py: 2.5,
                                borderRadius: 3,
                                background: aiAnalysis?.riskScore >= 85 
                                  ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                                  : aiAnalysis?.riskScore >= 70 
                                  ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                                  : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                fontWeight: 800,
                                fontSize: '1.1rem',
                                '&:hover': {
                                  transform: 'translateY(-4px)',
                                  boxShadow: aiAnalysis?.riskScore >= 85 
                                    ? '0 16px 48px rgba(239, 68, 68, 0.4)'
                                    : aiAnalysis?.riskScore >= 70 
                                    ? '0 16px 48px rgba(59, 130, 246, 0.4)'
                                    : '0 16px 48px rgba(16, 185, 129, 0.4)',
                                },
                                transition: 'all 0.3s ease',
                              }}
                            >
                              {submitting ? 'Processing...' : 
                               aiAnalysis?.riskScore >= 85 ? 'Proceed with High Risk' :
                               aiAnalysis?.riskScore >= 70 ? 'Proceed with Caution' : 
                               'Submit Safe Payment'}
                            </Button>
                            
                            {!aiAnalysis && (
                              <Alert severity="info" sx={{ mt: 3, borderRadius: 3 }}>
                                Please run AI analysis before submitting payment
                              </Alert>
                            )}
                            
                            <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
                              <Button
                                size="large"
                                variant="text"
                                onClick={() => {
                                  setStep(0);
                                  setEditMode(false);
                                }}
                                sx={{ fontWeight: 700 }}
                              >
                                Back to Edit
                              </Button>
                              <Button
                                size="large"
                                variant="text"
                                onClick={simulateAIAnalysis}
                                startIcon={<RefreshIcon />}
                                sx={{ fontWeight: 700 }}
                              >
                                Re-run Analysis
                              </Button>
                            </Box>
                          </CardContent>
                        </ModernCard>
                      </Box>
                    </Grid>
                  </Grid>
                </Stack>
              </StaggerContainer>
            )}

            {step === 2 && (
              <FadeIn delay={200}>
                <Box sx={{ maxWidth: 800, mx: 'auto' }}>
                  <ModernCard gradient>
                    <CardContent sx={{ p: 6, textAlign: 'center' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                        <Box sx={{
                          width: 140,
                          height: 140,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          boxShadow: '0 16px 48px rgba(16, 185, 129, 0.3)',
                        }}>
                          <CheckCircleIcon sx={{ fontSize: 80, color: 'white' }} />
                        </Box>
                      </Box>
                      
                      <Typography variant="h2" fontWeight="800" gutterBottom>
                        Payment Submitted Successfully!
                      </Typography>
                      
                      <Typography variant="h5" color="text.secondary" paragraph sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}>
                        Your payment has been processed with AI validation. All checks passed successfully.
                      </Typography>
                      
                      <ModernCard sx={{ textAlign: 'left', mb: 6 }}>
                        <CardContent>
                          <Typography variant="h5" fontWeight="800" gutterBottom>
                            Transaction Summary
                          </Typography>
                          <Grid container spacing={4}>
                            {[
                              { label: 'Transaction ID', value: `TXN-${Date.now().toString().slice(-8)}` },
                              { label: 'Reference', value: `REF-${Math.random().toString(36).substr(2, 9).toUpperCase()}` },
                              { label: 'Amount', value: `${formData.currency} ${formData.amount.toLocaleString()}` },
                              { label: 'Vendor', value: vendors.find(v => v.id === formData.vendorId)?.name || 'Unknown' },
                              { label: 'Status', value: 'Processing', chip: true },
                              { label: 'AI Risk Score', value: `${aiAnalysis?.riskScore || 0}/100`, chip: true },
                            ].map((detail, index) => (
                              <Grid item xs={12} md={6} key={index}>
                                <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                                  {detail.label}
                                </Typography>
                                {detail.chip ? (
                                  <Chip
                                    label={detail.value}
                                    size="medium"
                                    color={detail.label === 'Status' ? 'info' : 
                                           aiAnalysis?.riskScore >= 85 ? "error" : 
                                           aiAnalysis?.riskScore >= 70 ? "warning" : 
                                           aiAnalysis?.riskScore >= 50 ? "info" : "success"}
                                    sx={{ fontWeight: 800 }}
                                  />
                                ) : (
                                  <Typography variant="h6" fontWeight="800">
                                    {detail.value}
                                  </Typography>
                                )}
                              </Grid>
                            ))}
                          </Grid>
                        </CardContent>
                      </ModernCard>
                      
                      <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button
                          variant="outlined"
                          size="large"
                          startIcon={<ReceiptIcon />}
                          onClick={() => {
                            // Generate receipt
                            const receiptData = {
                              transactionId: `TXN-${Date.now().toString().slice(-8)}`,
                              ...formData,
                              vendor: vendors.find(v => v.id === formData.vendorId)?.name,
                              date: new Date().toLocaleDateString(),
                              aiRiskScore: aiAnalysis?.riskScore,
                              status: 'Submitted'
                            };
                            console.log('Receipt data:', receiptData);
                            setSnackbar({
                              open: true,
                              message: 'Receipt downloaded successfully',
                              severity: 'success'
                            });
                          }}
                          sx={{ 
                            px: 6, 
                            py: 2, 
                            borderRadius: 3,
                            borderWidth: 2,
                            fontWeight: 800,
                            '&:hover': {
                              borderWidth: 2,
                              transform: 'translateY(-2px)',
                            },
                            transition: 'all 0.3s ease',
                          }}
                        >
                          Download Receipt
                        </Button>
                        <Button
                          variant="contained"
                          size="large"
                          startIcon={<AddIcon />}
                          onClick={handleReset}
                          sx={{ 
                            px: 6, 
                            py: 2, 
                            borderRadius: 3,
                            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                            fontWeight: 800,
                            '&:hover': {
                              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                              transform: 'translateY(-2px)',
                              boxShadow: '0 16px 48px rgba(59, 130, 246, 0.4)',
                            },
                            transition: 'all 0.3s ease',
                          }}
                        >
                          New Payment
                        </Button>
                      </Box>
                    </CardContent>
                  </ModernCard>
                </Box>
              </FadeIn>
            )}
          </>
        )}
      </Container>

      {/* Transaction History Drawer */}
      <TransactionHistoryDrawer
        open={showHistory}
        onClose={() => setShowHistory(false)}
        transactions={allTransactions}
        onViewDetails={handleViewTransactionDetails}
      />

      {/* Transaction Details Modal */}
      <TransactionDetailsModal
        transaction={selectedTransaction}
        open={showTransactionDetails}
        onClose={() => setShowTransactionDetails(false)}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        TransitionComponent={Fade}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ 
            width: '100%',
            borderRadius: 3,
            fontWeight: 600,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          }}
          elevation={6}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default NewPayment;
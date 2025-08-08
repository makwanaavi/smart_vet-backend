export class MetricsData {
  receivedReview =
    'Track and display the total number of reviews received by your business accurately.';
  reviewSentiment =
    'Categorize reviews based on user sentiment as positive, neutral, or negative accurately.';
  reviewDistribution =
    'Analyze the distribution of reviews across different ratings to gain insights into user feedback patterns accurately.';
  attributeComparison =
    'Compare and evaluate various attributes of your business to make informed decisions effectively.';
  reviewTrends =
    "Track the evolving patterns and trends of your business's reviews over time to gain valuable insights.";
  competitorBenchmarking =
    'Compare your business performance against individual and overall competitors in your area, and identify areas for improvement effectively.';
  customerSatisfactionScore =
    'Measure and quantify customer satisfaction levels to gauge the overall perception of your business or product.';
  reviewSitesComparison =
    'Compare the review sites based on the number of reviews your business has received to identify the platform with the highest review volume.';
}
export const staticHeaders = {
  authority: 'www.google.com',
  accept: '*/*',
  'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8',
  referer: 'https://www.google.com/',
  'sec-ch-ua':
    '"Not.A/Brand";v="8", "Chromium";v="114", "Google Chrome";v="114"',
  'sec-ch-ua-arch': '"x86"',
  'sec-ch-ua-bitness': '"64"',
  'sec-ch-ua-full-version': '"114.0.5735.90"',
  'sec-ch-ua-full-version-list':
    '"Not.A/Brand";v="8.0.0.0", "Chromium";v="114.0.5735.90", "Google Chrome";v="114.0.5735.90"',
  'sec-ch-ua-mobile': '?0',
  'sec-ch-ua-platform': '"Linux"',
  'sec-ch-ua-platform-version': '"5.19.0"',
  'sec-ch-ua-wow64': '?0',
  'sec-fetch-dest': 'empty',
  'sec-fetch-mode': 'cors',
  'sec-fetch-site': 'same-origin',
  'user-agent':
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36',
};
export const userBusinessPlatformReviewsStaticData = {
  oneDay: {
    reviewRating: 0,
    platformReview: 0,
    yourStoreReview: 0,
  },
  lastWeek: {
    reviewRating: 0,
    platformReview: 0,
    yourStoreReview: 0,
  },
  lastMonth: {
    reviewRating: 0,
    platformReview: 0,
    yourStoreReview: 0,
  },
  totalReview: 0,
  totalReviewRatings: 0,
};
export const platformDetails = {
  google: {
    url: 'www.google.com',
    logo: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1683264824_38.png',
    name: 'google',
  },
  yelp: {
    url: 'www.yelp.com',
    logo: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1683264865_77.png',
    name: 'yelp',
  },
  zomato: {
    url: 'https://www.zomato.com/',
    logo: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1706598567_86.png',
    name: 'zomato',
  },
  quickReviews: {
    url: 'https://app.quickreviews.click/',
    logo: 'https://quickreviews.click/assets/images/logo/logo.png',
    name: 'quickReviews',
  },
  trustPilot: {
    url: 'https://www.trustpilot.com/',
    logo: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1716554904_62.png',
    name: 'trustPilot',
  },
  facebook: {
    url: 'https://www.facebook.com/',
    logo: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1722258674_4.png',
    name: 'facebook',
  },
};
export const quickReviewsAppSetUp = [
  'addBusinessScreenCard',
  'addBusinessScreenCard',
  'customAttributes',
  'addProductServices',
  'changeReviewModes',
  'addStaffMember',
  'inviteTeamMember',
  'tweakTextComplexity',
  'exploreMetrics',
  'addMorePlatforms',
  'orderQRCodeStand',
  'inviteYourFriend',
  'addAmazon',
  'addFlipkart',
  'inviteReviews',
  'shareReviewPost',
  'scanQRCode',
];
export const quickCampaignAppSetUp = [
  'sendFirstWhatsAppMessage',
  'sendYourFirstSms',
  'sendYourFirstEmail',
  'inviteReviewsOnWhatsApp',
  'exploreTemplates',
  'scheduleYourMessage',
  'sendYourFirstBulkCampaigns',
];
export const quickChatAppSetUp = [
  'testYourChatBots',
  'addYourChatbotToTheWebsite',
  'configureTheBotResponses',
  'changeBotDetails',
  'applyForWhatsAppBusinessApi',
];
export const quickSocialAppSetUp = [
  'connectYourInstagram',
  'connectYourFacebook',
  'connectYourTwitter',
  'shareYourFirstPost',
  'exploreTemplates',
  // 'shareAnyFestivalPost',
  'scheduleYourPost',
  'connectYourLinkedin',
];
export const quickAdsAppSetUp = [
  'connectFacebookAccount',
  'connectInstagramAccount',
  'createYourFirstCampaignOnFacebook',
  // 'followUpALeadsOrChangeTheStatus',
];

export const quickAgentAppSetUp = [
  'activeYourFirstAgent',
  // 'customiseYourAgent',
  'acceptYourFirstTask',
];

export const firstTimeAgentDataPointValue = [
  {
    key: 'totalAgents',
    value: 0,
    viewName: 'Total Agent Profiles',
  },
  {
    key: 'taskApproved',
    value: 0,
    viewName: 'Task Approved',
  },
  {
    key: 'suggestedTask',
    value: 0,
    viewName: 'Suggested Task',
  },
];

//Not used yet

export const cardNotForStandard = {
  addStaffMember: 'addStaffMember',
  shareReviewPost: 'shareReviewPost',
  addYourBusinessAttributes: 'customAttributes',
  tweakTheAutoGeneratedText: 'tweakTextComplexity',
  addProductAndServices: 'addProductServices',
  addMorePlatforms: 'addMorePlatforms',
};

export const cardNameToSetupMap = {
  ...cardNotForStandard,
  addYourBusiness: 'addBusinessScreenCard',
  changeReviewModes: 'changeReviewModes',
  inviteYourTeamMember: 'inviteTeamMember',
  exploreTheMetrics: 'exploreMetrics',
  orderYourBusinessQRCode: 'orderQRCodeStand',
  inviteYourFriend: 'inviteYourFriend',
  inviteReviews: 'inviteReviews',
  addAmazonProducts: 'addAmazon',
  addFlipkartProducts: 'addFlipkart',
};
export const commonTasks = [
  'customAttributes',
  'scanQRCode',
  'tweakTextComplexity',
  'exploreMetrics',
];

export const onlineTasks = [
  ...commonTasks,
  'addAmazon',
  'addFlipkart',
  'inviteReviews',
];

export const physicalTasks = [
  ...commonTasks,
  'addProductServices',
  'addStaffMember',
  'addMorePlatforms',
];

export const tableNameMapping = {
  amazon: 'amazon_product',
  flipkart: 'flipkart_product',
};

export const commonCard = [
  {
    cardName: 'Add Business',
    type: 'addBusinessScreenCard',
    btnName: 'Add Business',
    isLearnMore: false,
    isSkip: false,
  },
  {
    cardName: 'Add Custom Attributes',
    type: 'customAttributes',
    btnName: 'Add Attributes',
    isLearnMore: true,
    isSkip: false,
  },
  {
    cardName: 'Review Screen Mode',
    type: 'changeReviewModes',
    btnName: 'Set Mode',
    isLearnMore: false,
    isSkip: true,
  },
  {
    cardName: 'Invite Team Members',
    type: 'inviteTeamMember',
    btnName: 'Invite Member',
    isLearnMore: false,
    isSkip: true,
  },
  {
    cardName: 'Tweak The Auto-Generate Text Complexity',
    type: 'tweakTextComplexity',
    btnName: 'Set Complexity',
    isLearnMore: false,
    isSkip: true,
  },
  {
    cardName: 'Review Metrics & Take Actions',
    type: 'exploreMetrics',
    btnName: 'Check Metrics',
    isLearnMore: false,
    isSkip: true,
  },
  {
    cardName: 'Invite Your Friends',
    type: 'inviteYourFriend',
    btnName: 'Invite Friends',
    isLearnMore: false,
    isSkip: true,
  },
  {
    cardName: 'Share Created Posts',
    type: 'shareReviewPost',
    btnName: 'Share Post',
    isLearnMore: true,
    isSkip: false,
  },
];

export const physicalBusinessCard = [
  ...commonCard,
  {
    cardName: 'Add Products & Services',
    type: 'addProductServices',
    btnName: 'Add Products',
    isLearnMore: true,
    isSkip: false,
  },
  {
    cardName: 'Add Staff Member',
    type: 'addStaffMember',
    btnName: 'Add Staff',
    isLearnMore: false,
    isSkip: true,
  },
  {
    cardName: 'Add More Review Platforms',
    type: 'addMorePlatforms',
    btnName: 'Add Platforms',
    isLearnMore: false,
    isSkip: true,
  },
];

export const onlineBusinessCards = [
  ...commonCard,
  {
    cardName: 'Add Amazon Products',
    type: 'addAmazon',
    btnName: 'Add Products',
    isLearnMore: true,
    isSkip: false,
  },
  {
    cardName: 'Add Flipkart Products',
    type: 'addFlipkart',
    btnName: 'Add Products',
    isLearnMore: true,
    isSkip: false,
  },
  {
    cardName: 'Send Review Invitation',
    type: 'inviteReviews',
    btnName: 'Invite Customer',
    isLearnMore: true,
    isSkip: false,
  },
];

export const defaultBusinessProfileURL =
  'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1720682684_12.png';

export const allowedGridSizes = [3, 5, 7, 9];
export const validExtensions = {
  PHOTO: [
    '.jpg',
    '.png',
    '.gif',
    '.bmp',
    '.tiff',
    '.webp',
    '.svg',
    '.raw',
    '.heif',
    '.ico',
    '.jfif',
    '.exif',
    '.pbm',
    '.ppm',
    '.pgm',
    '.jpeg',
  ],
  VIDEO: [
    '.mp4',
    '.mov',
    '.avi',
    '.mkv',
    '.wmv',
    '.flv',
    '.webm',
    '.mpeg',
    '.3gp',
    '.vob',
    '.hevc',
    '.prores',
    '.dcp',
    '.mxfl',
    '.avchd',
    '.swf',
    '.xavc',
    '.av1',
    '.vvc',
  ],
};

export const quickHubProducts = [
  'Quick Reviews',
  'Quick Social',
  'Quick Chat',
  'Quick Campaigns',
  'Quick Ads',
  'Quick Agent',
];

export const staticErrorDescription = {
  description:
    'The server encountered an error. The incident has been reported to admins',
};
export const reviewFilterConditions = [
  'positiveReview',
  'negativeReview',
  'fiveStarReview',
  'fourStarReview',
  'threeStarReview',
  'twoStarReview',
  'oneStarReview',
];

export const instagramAndFacebookInsights: any = [
  {
    title: 'Impressions',
    value: 0,
  },
  {
    title: 'Accounts reached',
    value: 0,
  },
  {
    title: 'Likes',
    value: 0,
  },
  {
    title: 'Comments',
    value: 0,
  },
  {
    title: 'Shares',
    value: 0,
  },
  {
    title: 'Post interactions',
    value: 0,
  },
];

export const quickCampaignDataPoint = [
  {
    key: 'SMS',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1729225853_7.png',
    value: 0,
    backgroundColor: '#E4DEF8',
  },
  {
    key: 'Email',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1729225854_83.png',
    value: 0,
    backgroundColor: '#FFF1D1',
  },
  {
    key: 'WhatsApp',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1729225853_47.png',
    value: 0,
    backgroundColor: '#FFE2E1',
  },
  {
    key: 'Campaign',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1731653666_38.png',
    value: 0,
    backgroundColor: '#DBE9FB',
  },
  {
    key: 'Open Rate',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1731653436_21.png',
    value: 0,
    backgroundColor: '#D4EBDE',
  },
  {
    key: 'Click Rate',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1731653500_55.png',
    value: 0,
    backgroundColor: '#E4DEF8',
  },
];

export const rareErrorStringForComparing = {
  notEligibleForMenuCategory:
    'is not in an eligible category for a food menu. Code: FAILED_PRECONDITION',
  requestedEntityNotFound: 'Requested entity was not found.',
  minimumMetaAdsBudget: 'Your ad set budget must be more than',
  metaTokenRevokedOrExpired:
    'Error validating access token: The session has been invalidated because the user changed their password or Facebook has changed the session for security reasons.',
  prismaClientDateValidationError: 'Date object is invalid',
  startTimeForAdsCannotBeEdited: `"start_time" cannot be edited if the ad set has already started.`,
  cannotChangeAdsDailyBudgetToLifetime:
    'Setting the new budget to be non-recurring is not allowed',
  actionBlockDueToAdsPaymentIssue:
    'The user does not have permission for this action.',
};
export const QuickAddActivities = {
  followUpViaCall: 'Follow Up Via Call',
  followUpViaWhatsApp: 'Follow Up Via Whatsapp',
  followUpViaMessage: 'Follow Up Via Message',
  followUpDateChanged: 'Upcoming Follow Up on $$followUpDate$$',
  statusChanged: 'Status Changed: $$status$$',
  sendNotificationTurnOn: 'Send Notification Turned On',
  sendNotificationTurnOff: 'Send Notification Turned Off',
};

export const reviewGenerationDefaultSettingForOnline: any = {
  minToken: 40,
  maxToken: 70,
  languageComplexity: 'simple',
  temperature: 0.6,
  attributeCount: 3,
  reviewLanguage: 'english',
};

export const reviewGenerationDefaultSettingForOffline: any = {
  ...reviewGenerationDefaultSettingForOnline,
  likedProductServicesFrequency: 0.26,
  agentName: false,
  userTriedProducts: false,
  userTriedServices: false,
};

export const chatIntegrationCode = `
<link
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
  rel="stylesheet" />
<div
id="chatbot-modal"
style="
  display: none;
  border-radius: 0px;
  position: fixed;
  bottom: 110px;
  right: 25px;
  width: 400px;
  height: 600px;
  background-color: white;
  z-index: 1000;
">
<iframe id="chatbot-iframe" src="###chatBotLink###"
    style="width: 100%; height: 100%; border: 1px solid #ccc; border-radius: 12px; outline: none; box-shadow: none;"></iframe>
<button
  onclick="toggleChatbot()"
  style="position: absolute; top: 10px; right: 10px; border: none; background: none">
  <i
    class="fas fa-times"
    style="font-size: 21px; color: white; padding: 8.5px; padding-right:20px; background-color: ###chatBotColor###;"></i>
</button>
</div>
<div
id="chatbot-icon"
style="
  position: fixed;
  bottom: 25px;
  right: 25px;
  padding: 18px;
  border-radius: 50%;
  background-color: ###chatBotColor###;;
  height: 35px;
  width: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
">
<i
  id="chatIcon"
  class="fa-solid fa-comment-dots"
  onclick="toggleChatbot()"
  style="font-size: 30px; cursor: pointer; color: white"></i>
</div>
<script>
function toggleChatbot() {
  const chatbotModal = document.getElementById('chatbot-modal');
  const chatIcon = document.getElementById('chatIcon');

  if (chatbotModal.style.display === 'none' || chatbotModal.style.display === '') {
    chatbotModal.style.display = 'block';
    chatIcon.classList.remove('fa-comment-dots');
    chatIcon.classList.add('fa-times');
  } else {
    chatbotModal.style.display = 'none';
    chatIcon.classList.remove('fa-times');
    chatIcon.classList.add('fa-comment-dots');
  }
}
</script>`;

export const quickCampaignPlatformAndAccessLimitMapping = {
  1: 'sendEmailCampaignMessages',
  2: 'sendSmsCampaignMessages',
  3: 'sendWhatsCampaignMessages',
};

export const taskStatusOrder = {
  Suggested: 0,
  Approved: 1,
  Rejected: 2,
  Expired: 3,
  Failed: 4,
};

export const quickAgentTaskValidation = {
  subscriptionNeeded: {
    message: 'Subscription needed',
    subMessage:
      'It seems like you don’t have an active subscription of ###productName### to approve this task, please subscribe to continue use of ###agentName###.',
    validationType: 'subscriptionNeeded',
  },
  quickAds: {
    message: 'No ad account linked',
    subMessage:
      'It seems like you haven’t connected your ad account. Connect to use the ###agentName###.',
    validationType: 'quickAds',
  },
  quickChatWhatsApp: {
    message: 'WhatsApp Business API is not live',
    subMessage:
      'It seems like your WhatsApp Business API is not active. Activate it in ###productName### to use the ###agentName###.',
    validationType: 'quickChatWhatsApp',
  },
  quickSocial: {
    message: 'No social account connected',
    subMessage:
      'It seems like you haven’t Connect Social media account to Quick Social. Connect your social media accounts to use the ###productName###',
    validationType: 'quickSocial',
  },
};
export const quickAgentHomePageImageIcons = {
  totalAgents:
    'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1748851111_30.png',
  taskApproved:
    'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1748851110_57.png',
  suggestedTask:
    'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1748851108_94.png',
};

export const whatsBusinessDeployedURLs = {
  UAT: 'https://ws-meta-whatsapp-uat.quickhub.ai/graphql',
  STAGING: 'https://whatsapp-staging.quickreviews.click/graphql',
  PROD: 'https://whatsapp.quickhub.ai/graphql',
};

export const webChatSystemMessageConfig: any = {
  handlerChangeToAgent: [
    { for: 'owner', message: 'Chat is assigned to you' },
    { for: 'client', message: 'Chat is assigned to $$agentName$$' },
  ],
  requestingOwnerAssistance: [
    {
      for: 'client',
      message: 'Assigning your chat to a human agent. Please wait a moment',
    },
  ],
  chatResolve: [
    {
      for: 'both',
      message: 'The conversation has been successfully resolved',
    },
    {
      for: 'both',
      message: 'Chat is assigned to Quick Bot',
    },
  ],
};

export const addOnIcon = [
  {
    key: 'sms',
    value: 'SMS',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1729225853_7.png',
  },
  {
    key: 'email',
    value: 'Email',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1729225854_83.png',
  },
  {
    key: 'whats_app',
    value: 'WhatsApp',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1729225853_47.png',
  },
  {
    key: 'auto_generated_review',
    value: 'Autogenerated Review',
    icon: 'https://quick-review.s3.us-east-1.amazonaws.com/user-image/1750255467_42.png',
  },
];
export const staticPlatformKeys = {
  '1': 'email',
  '2': 'sms',
  '3': 'whats_app',
};

export const staticProductsMap = {
  quick_reviews: 7,
  quick_social: 8,
  quick_chat: 9,
  quick_campaigns: 10,
  quick_ads: 11,
  quick_agent: 14,
  quick_bundle: 12,
};

export const invitedUsersRoleIdMapping = {
  ADMIN: 1,
  MANAGER: 3,
};

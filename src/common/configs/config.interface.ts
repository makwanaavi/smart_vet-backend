export interface Config {
  nest: NestConfig;
  s3: S3Config;
  cors: CorsConfig;
  swagger: SwaggerConfig;
  graphql: GraphqlConfig;
  security: SecurityConfig;
  auth: number;
  api: number;
  audit: number;
  exchangeRateUrl: string;
  errorEmailId: string;
  userLocationUrl: string;
  yelpReviewPlatform: string;
  reviewRatingYelpUrl: string;
  yelpSearchBusiness: string;
  googleMapApiUrl: string;
  placesUrl: string;
  nextPageTokenURL: string;
  googleBusinessUrl: string;
  googleBusinessPlaceIdUrl: string;
  ipStackUrl: string;
  ipInfo: string;
  googleReviewRedirectUrl: string;
  updateGoogleBusinessStatus: string;
  updateGoogleBusinessAddress: string;
  yelpReviewRedirectUrl: string;
  amazonReviewRedirectUrl: string;
  myBusinessApiScopeUrl: string;
  myBusinessApi: string;
  createFAQUrl: string;
  ansFAQUrl: string;
  twitterOauthUrl: string;
  twitterAccessTokenUrl: string;
  verifyTwitterUser: string;
  revokeTwitterAccessUrl: string;
  replyFacebookReviewUrl: string;
  facebookUrl: string;
  longFaceBookUrl: string;
  trustPilotReplyToReviewRedirectUrl: string;
  googleMyBusinessMediaUrl: string;
  facebookLeadsUrl: string;
  googleMyBusinessDetailUrl: string;
  googleMyBusinessServicesUrl: string;
  googleMyBusinessPostsUrl: string;
  updateGoogleServicesUrl: string;
  updateGoogleServicesUrlV2: string;
  googleBusinessPostUrl: string;
  googleBusinessBaseUrl: string;
  googleActiveAttributesUrl: string;
  getGoogleAttributesSuggestionsUrl: string;
  updateGoogleAttributeUrl: string;
  updateGoogleBusinessDetailsUrl: string;
  getFacebookPostOnPostIdUrl: string;
  getFacebookFeedUrl: string;
  getAboutFacebookPageUrl: string;
  getFacebookPageInsightsUrl: string;
  getAllFacebookBusinessUrl: string;
  getInstagramBusinessUrl: string;
  getInstagramProfileUrl: string;
  instagramMediaContainerUrl: string;
  createInstagramPostUrl: string;
  getInstagramPostInsightUrl: string;
  getInstagramPostsUrl: string;
  getPostDetails: string;
  getCarouselPostDetails: string;
  publishFacebookPostsUrl: string;
  longAccessInstagramUrl: string;
  revokePermissionUrl: string;
  linkedinBaseUrl: string;
  getLinkedinAccessToken: string;
  revokeLinkedinAccess: string;
  googleGetMyBusinessVerificationStatusUrl: string;
  getLinkedinImageUrl: string;
  likeAndUnlikeCommentAndPostUrl: string;
  updateAndDeletePostUrl: string;
  commentOrReplyOnFacebookPostUrl: string;
  getCommentOnCommentIdUrl: string;
  deleteFacebookCommentUrl: string;
  updateCommentOrReplyOnFacebookPostUrl: string;
  subscribeFBPage: string;
  connectMetaAds: string;
  checkInstagramConnectorNot: string;
  getAboutFacebookPageUrlLimitedFieldsUrl: string;
  createQuickAdsCampaignUrl: string;
  updatesQuickAdsCampaignUrl: string;
  createQuickAdSetUrl: string;
  updatesQuickAdSetUrl: string;
  createAdCreativeUrl: string;
  createAdUrl: string;
  createInstantFormUrl: string;
  createSampleAdsPixelUrl: string;
  getSampleAdsPixelUrl: string;
  getInstagramActorIdUrl: string;
  adsInsideUrl: string;
  publishAdsUrl: string;
  estimateReachUrl: string;
  searchAdsGeolocationUrl: string;
  getAdsPreviewUrl: string;
  getLeadFormDetailsUrl: string;
  googleGetMyBusinessMenuUrl: string;
  googleMediaUrl: string;
  verifyMetaWhatsAppDestination: string;
  getAllTweetsUrl: string;
  getJustPostedInstagramPostsDetailsUrl: string;
  subscribeAdsWebhook: string;
  facebookReelUrl: string;
  metaRequestUrl: string;
  getFacebookVideoPostOnPIdUrl: string;
  pauseAdsSectionsUrl: string;
  getLinkedinAllPosts: string;
  getFacebookPostCommentsOnPostIdUrl: string;
  getLiveAdsAccountBillingInfoUrl: string;
  getPageInstantFormsUrl: string;
  msg91MobileLoginTemp1: string;
  msg91MobileVerificationTemp1: string;
  sendMobileOtpUsingMsg91FlowUrl: string;
}

export interface NestConfig {
  port: number;
}

export interface CorsConfig {
  enabled: boolean;
}

export interface SwaggerConfig {
  enabled: boolean;
  title: string;
  description: string;
  version: string;
  path: string;
}

export interface GraphqlConfig {
  playgroundEnabled: boolean;
  debug: boolean;
  schemaDestination: string;
  sortSchema: boolean;
}

export interface SecurityConfig {
  expiresIn: string;
  refreshIn: string;
  bcryptSaltOrRound: string | number;
  ClinetExpiresIn: string;
  ClinetRefreshIn: string;
}

export interface S3Config {
  tempQR: string;
  publicBucket: string;
  files: string;
  quickReview: string;
  userImage: string;
  templateSocialPost: string;
}

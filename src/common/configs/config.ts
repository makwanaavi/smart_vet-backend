import type { Config } from './config.interface';
const metaBaseUrl = 'https://graph.facebook.com/v20.0/';
const metaBaseUrlV22 = 'https://graph.facebook.com/v22.0/';
const facebookPageOrPostQueryParams =
  'id,created_time,attachments{media_type,media,url,subattachments},message,comments.summary(true),likes.summary(true),reactions.summary(true),shares,insights.metric(post_impressions,post_impressions_unique),permalink_url';
const config: Config = {
  // PORT
  auth: 3000,
  api: 3001,
  audit: 3002,

  // Error email send
  // errorEmailId:
  //   'viraj@woyce.io,atalole@woyce.io,stilekar@woyce.io,cbhagat@woyce.io,rajesh@woyce.io',
  errorEmailId: 'error@quickhub.ai',
  yelpReviewPlatform:
    'https://api.yelp.com/v3/businesses/$$placeId$$/reviews?limit:5&sort_by:newest',
  reviewRatingYelpUrl: 'https://api.yelp.com/v3/businesses/$$placeId$$',
  googleReviewRedirectUrl:
    'https://www.google.com/maps/contrib/$$reviewerIdText$$/place/$$placeId$$',
  yelpReviewRedirectUrl: 'https://www.yelp.com/writeareview/biz/$$placeId$$',
  amazonReviewRedirectUrl:
    'https://www.amazon.in/review/create-review?asin=$$placeId$$',
  googleBusinessUrl:
    'https://mybusiness.googleapis.com/v4/#accountId#/#locationId#/media',
  googleBusinessPlaceIdUrl:
    'https://mybusiness.googleapis.com/v4/accounts/#accountId#/locations',
  userLocationUrl: 'http://ip-api.com/json/',
  yelpSearchBusiness:
    'https://api.yelp.com/v3/businesses/search?term=$$businessName$$&location=$$location$$&limit=$$limit$$&offset=$$offset$$',
  googleMapApiUrl:
    'https://maps.googleapis.com/maps/api/geocode/json?address=$$city$$&state=$$state$$&key=$$googleMapApiKey$$',
  placesUrl:
    'https://maps.googleapis.com/maps/api/place/textsearch/json?location=$$lat$$%2C$$lng$$&query=$$query$$&radius=$$radius$$&key=$$googleMapApiKey$$',
  nextPageTokenURL:
    'https://maps.googleapis.com/maps/api/place/nearbysearch/json?pagetoken==$$nextPageToken$$&key=$$googleMapApiKey$$',
  ipStackUrl:
    'https://api.ipstack.com/$$ipAddress$$?access_key=ac62819632432bab1c226bd67afec17a',
  ipInfo: 'https://ipinfo.io/$$ipAddress$$/json',
  exchangeRateUrl: 'https://api.exchangerate-api.com/v4/latest/USD',
  //My google business APIS Start
  myBusinessApiScopeUrl: 'https://www.googleapis.com/auth/business.manage',
  myBusinessApi: 'https://mybusiness.googleapis.com/v4',
  googleMyBusinessMediaUrl:
    'https://mybusiness.googleapis.com/v4/$$accountId$$/$$locationId$$/media',
  googleMyBusinessDetailUrl:
    'https://mybusinessbusinessinformation.googleapis.com/v1/$$locationId$$?read_mask=storeCode,regularHours,name,languageCode,title,phoneNumbers,categories,storefrontAddress,websiteUri,regularHours,specialHours,serviceArea,labels,adWordsLocationExtensions,latlng,openInfo,metadata,profile,relationshipData,moreHours',
  googleMyBusinessServicesUrl:
    'https://mybusinessbusinessinformation.googleapis.com/v1/$$locationId$$?readMask=serviceItems',
  googleMyBusinessPostsUrl:
    'https://mybusiness.googleapis.com/v4/$$accountId$$/$$locationId$$/localPosts',
  createFAQUrl:
    'https://mybusinessqanda.googleapis.com/v1/locations/$$locationId$$/questions',
  ansFAQUrl:
    'https://mybusinessqanda.googleapis.com/v1/$$locationId$$/questions/$$questionId$$/answers:upsert',
  googleBusinessPostUrl:
    'https://mybusiness.googleapis.com/v4/$$accountId$$/$$locationId$$/localPosts',
  updateGoogleServicesUrl:
    'https://mybusinessbusinessinformation.googleapis.com/v1/locations/$$locationId$$?updateMask=serviceItems',
  updateGoogleServicesUrlV2:
    'https://mybusinessbusinessinformation.googleapis.com/v1/$$locationId$$?updateMask=serviceItems',
  googleBusinessBaseUrl: 'https://mybusiness.googleapis.com/v4',
  updateGoogleBusinessStatus:
    'https://mybusinessbusinessinformation.googleapis.com/v1/$$locationId$$?updateMask=openInfo',
  updateGoogleBusinessAddress:
    'https://mybusinessbusinessinformation.googleapis.com/v1/$$locationId$$?updateMask=storefrontAddress',
  googleGetMyBusinessVerificationStatusUrl:
    'https://mybusinessverifications.googleapis.com/v1/$$locationId$$/verifications',
  googleGetMyBusinessMenuUrl:
    'https://mybusiness.googleapis.com/v4/$$accountId$$/$$locationId$$/foodMenus',
  googleMediaUrl:
    'https://mybusiness.googleapis.com/v4/$$accountId$$/$$locationId$$/media/$$mediaKey$$',
  //Twitter APIS Starts
  twitterOauthUrl: 'https://api.twitter.com/oauth/request_token',
  twitterAccessTokenUrl: 'https://api.twitter.com/oauth/access_token',
  getAllTweetsUrl: `https://api.twitter.com/2/users/$$userId$$/tweets`,
  verifyTwitterUser:
    'https://api.twitter.com/1.1/account/verify_credentials.json',
  revokeTwitterAccessUrl: 'https://api.twitter.com/1.1/oauth/invalidate_token',
  //FaceBook APIS Starts
  replyFacebookReviewUrl: `${metaBaseUrlV22}$$reviewId$$/comments?message=$$reply$$&access_token=$$accessToken$$`,
  facebookUrl: `${metaBaseUrlV22}me/accounts?access_token=$$accessToken$$`,
  longFaceBookUrl: `${metaBaseUrlV22}oauth/access_token?grant_type=fb_exchange_token&client_id=$$clientId$$&client_secret=$$clientSecret$$&fb_exchange_token=$$longToken$$`,
  trustPilotReplyToReviewRedirectUrl:
    'https://www.trustpilot.com/reviews/$$reviewId$$',
  googleActiveAttributesUrl:
    'https://mybusinessbusinessinformation.googleapis.com/v1/$$locationId$$/attributes',
  getGoogleAttributesSuggestionsUrl:
    ' https://mybusinessbusinessinformation.googleapis.com/v1/attributes?parent=$$locationId$$',
  updateGoogleAttributeUrl:
    'https://mybusinessbusinessinformation.googleapis.com/v1/$$locationId$$/attributes?attributeMask=',
  updateGoogleBusinessDetailsUrl:
    'https://mybusinessbusinessinformation.googleapis.com/v1/$$locationId$$?updateMask=',
  publishFacebookPostsUrl: `${metaBaseUrlV22}$$pageId$$/$$postType$$?access_token=$$accessToken$$`,
  facebookLeadsUrl:
    'https://graph.facebook.com/$$pageId$$/subscribed_apps?subscribed_fields=leadgen,feed&access_token=$$accessToken$$',
  getFacebookPostOnPostIdUrl: `${metaBaseUrlV22}$$postId$$?fields=${facebookPageOrPostQueryParams}&access_token=$$accessToken$$`,
  getFacebookFeedUrl: `${metaBaseUrlV22}$$pageId$$/feed?fields=${facebookPageOrPostQueryParams}&access_token=$$accessToken$$`,
  getAboutFacebookPageUrl:
    'https://graph.facebook.com/$$pageId$$?fields=id,name,about,emails,attire,bio,website,location,company_overview,description,phone,picture.height(400).width(400),cover,category,link&access_token=$$accessToken$$',
  getFacebookPageInsightsUrl: `${metaBaseUrlV22}$$pageId$$/insights?metric=page_follows,page_impressions,page_post_engagements&access_token=$$accessToken$$`,
  commentOrReplyOnFacebookPostUrl: `${metaBaseUrlV22}$$objectId$$/comments?access_token=$$accessToken$$`,
  updateCommentOrReplyOnFacebookPostUrl: `${metaBaseUrlV22}$$objectId$$?access_token=$$accessToken$$`,
  getCommentOnCommentIdUrl: `${metaBaseUrlV22}$$objectId$$?fields=id,message,created_time,parent{id},from.summary(true){id,name,picture.height(400).width(400)},likes.summary(true),reactions.summary(true),attachment,comments.summary(true).filter(stream){id,message,created_time,from.summary(true){id,name ,picture.height(400).width(400)},likes.summary(true),reactions.summary(true),parent{id},attachment,replies.summary(true){id,message,created_time,from.summary(true){id , name , picture.height(400).width(400)},likes.summary(true),reactions.summary(true),parent{id},message_tags,attachment},message_tags}&access_token=$$accessToken$$`,
  deleteFacebookCommentUrl: `${metaBaseUrlV22}$$objectId$$?access_token=$$accessToken$$`,
  subscribeFBPage: `https://graph.facebook.com/v22.0/###pageId###/subscribed_apps`,
  //Instagram APIs start
  getAllFacebookBusinessUrl: `${metaBaseUrlV22}me/accounts?access_token=`,
  getInstagramBusinessUrl: `${metaBaseUrlV22}###pageId###?fields=instagram_business_account&access_token=###access_token###`,
  getInstagramProfileUrl: `${metaBaseUrlV22}###instagramId###?fields=id,username,ig_id,biography,profile_picture_url,followers_count,follows_count,name,media_count,website&access_token=###access_token###`,
  getInstagramPostsUrl: `${metaBaseUrlV22}###instagramId###/media?fields=id,children,caption,is_shared_to_feed,media_type,media_url,owner,permalink,thumbnail_url,timestamp,username,like_count,comments_count&access_token=###access_token###`,
  getInstagramPostInsightUrl: `${metaBaseUrlV22}###mediaId###/insights?metric=reach,likes,comments,shares,total_interactions&access_token=###access_token###`,
  createInstagramPostUrl: `${metaBaseUrlV22}###instagramId###/media_publish`,
  instagramMediaContainerUrl: `${metaBaseUrlV22}###instagramId###/media`,
  longAccessInstagramUrl: `${metaBaseUrlV22}oauth/access_token`,
  revokePermissionUrl: `${metaBaseUrlV22}$$userId$$/permissions?access_token=$$accessToken$$`,
  getAboutFacebookPageUrlLimitedFieldsUrl: `${metaBaseUrlV22}$$pageId$$?fields=picture.height(400).width(400),is_verified,insights.metric(page_follows)&access_token=$$access_token$$`,
  getJustPostedInstagramPostsDetailsUrl: `https://graph.facebook.com/v20.0/###postId###?fields=id,caption,is_shared_to_feed,media_type,media_url,owner,permalink,thumbnail_url,timestamp,username,like_count,comments_count&access_token=###access_token###`,
  getPostDetails: `${metaBaseUrlV22}$$postId$$?fields=id,media_type,media_url,children,caption,permalink,like_count,comments_count,is_shared_to_feed,owner,thumbnail_url,timestamp,username&access_token=$$accessToken$$`,
  getCarouselPostDetails: `${metaBaseUrlV22}$$postId$$/children?fields=id,media_type,media_url,thumbnail_url,timestamp&access_token=$$accessToken$$`,
  //Linkedin Urls
  linkedinBaseUrl: `https://api.linkedin.com/v2`,
  getLinkedinAccessToken: `https://www.linkedin.com/oauth/v2/accessToken`,
  revokeLinkedinAccess: `https://www.linkedin.com/oauth/v2/revoke`,
  getLinkedinImageUrl: `https://api.linkedin.com/v2/images/urn:li:image:###imageId###`,
  likeAndUnlikeCommentAndPostUrl: `${metaBaseUrlV22}$$postOrCommentId$$/likes?access_token=$$accessToken$$`,
  updateAndDeletePostUrl: `${metaBaseUrlV22}$$postId$$/?access_token=$$accessToken$$`,
  connectMetaAds: 'https://www.facebook.com/v21.0/dialog/oauth',
  getLinkedinAllPosts: `https://api.linkedin.com/rest/posts?q=author&author=urn:li:organization:###organizationId###&###condition###&sortBy=LAST_MODIFIED&start=###start###`,
  checkInstagramConnectorNot:
    'https://graph.facebook.com/v21.0/$$pageId$$?fields=instagram_business_account&access_token=$$accessToken$$',
  //Ads Urls
  createQuickAdsCampaignUrl: `${metaBaseUrlV22}$$objectId$$/campaigns?access_token=$$accessToken$$`,
  updatesQuickAdsCampaignUrl: `${metaBaseUrlV22}$$objectId$$?access_token=$$accessToken$$`,
  createQuickAdSetUrl: `${metaBaseUrlV22}$$objectId$$/adsets?access_token=$$accessToken$$`,
  updatesQuickAdSetUrl: `${metaBaseUrlV22}$$objectId$$?access_token=$$accessToken$$`,
  createAdCreativeUrl: `${metaBaseUrlV22}$$objectId$$/adcreatives?access_token=$$accessToken$$`,
  createAdUrl: `${metaBaseUrlV22}$$objectId$$/ads?access_token=$$accessToken$$`,
  createInstantFormUrl: `${metaBaseUrlV22}$$pageId$$/leadgen_forms?access_token=$$accessToken$$`,
  createSampleAdsPixelUrl: `${metaBaseUrlV22}$$objectId$$/adspixels?access_token=$$accessToken$$`,
  getSampleAdsPixelUrl: `${metaBaseUrlV22}$$objectId$$/adspixels?access_token=$$accessToken$$`,
  getInstagramActorIdUrl: `${metaBaseUrlV22}$$objectId$$/instagram_accounts?access_token=$$accessToken$$`,
  publishAdsUrl: `https://graph.facebook.com/v22.0?access_token=$$accessToken$$`,
  estimateReachUrl: `${metaBaseUrlV22}$$addAccountId$$/reachestimate?access_token=$$accessToken$$&targeting_spec=$$targetingUser$$`,
  getLeadFormDetailsUrl: `https://graph.facebook.com/v22.0/$$leadId$$?access_token=$$access_token$$`,
  adsInsideUrl:
    'https://graph.facebook.com/v22.0/$$quickHubAdsCampaignId$$/insights?access_token=$$accessToken$$&fields=$$fields$$&level=campaign&breakdowns=$$breakdowns$$&date_preset=$$datePreset$$',
  searchAdsGeolocationUrl: `${metaBaseUrlV22}search?access_token=$$accessToken$$`,
  getAdsPreviewUrl: `${metaBaseUrlV22}$$adCreativesId$$/previews?ad_format=$$ad_format$$&access_token=$$accessToken$$`,
  verifyMetaWhatsAppDestination: `${metaBaseUrlV22}$$pageId$$/page_whatsapp_number_verification?access_token=$$accessToken$$`,
  subscribeAdsWebhook: `${metaBaseUrlV22}$$adsAccountId$$/subscribed_apps?app_id=$$appId$$`,
  pauseAdsSectionsUrl: `${metaBaseUrlV22}$$adsSectionId$$?access_token=$$accessToken$$`,
  getLiveAdsAccountBillingInfoUrl: `${metaBaseUrlV22}$$adsAccountId$$?access_token=$$accessToken$$&fields=balance,min_daily_budget,currency,funding_source_details`,
  getPageInstantFormsUrl: `${metaBaseUrlV22}$$pageId$$/leadgen_forms?access_token=$$accessToken$$&fields=id,name,question_page_custom_headline,status,questions`,
  //facebook
  facebookReelUrl: `${metaBaseUrlV22}$$pageId$$/video_reels`,
  metaRequestUrl: 'https://graph.facebook.com/v22.0',
  getFacebookVideoPostOnPIdUrl: `${metaBaseUrlV22}$$postId$$?fields=id,description,created_time,comments.summary(true),likes.summary(true),permalink_url,thumbnails,source,views,video_insights,privacy&access_token=$$accessToken$$`,
  getFacebookPostCommentsOnPostIdUrl: `https://graph.facebook.com/v22.0/$$postId$$/comments?fields=id,message,created_time,from.summary(true){id,name,picture.height(400).width(400)},likes.summary(true),reactions.summary(true),attachment,comments.summary(true).filter(stream){id,message,created_time,from.summary(true){id,name ,picture.height(400).width(400)},likes.summary(true),reactions.summary(true),parent{id},attachment,replies.summary(true){id,message,created_time,from.summary(true){id , name , picture.height(400).width(400)},likes.summary(true),reactions.summary(true),parent{id},message_tags,attachment},message_tags},shares,paging&access_token=$$accessToken$$`,
  // msg91
  msg91MobileLoginTemp1: '68622c55d6fc053dc8026bc4',
  msg91MobileVerificationTemp1: '',
  sendMobileOtpUsingMsg91FlowUrl: 'https://control.msg91.com/api/v5/flow',
  nest: {
    port: 3000,
  },
  cors: {
    enabled: true,
  },
  swagger: {
    enabled: true,
    title: 'Nestjs FTW',
    description: 'The nestjs API description',
    version: '1.5',
    path: 'api',
  },
  graphql: {
    playgroundEnabled: process.env.ENV === 'PROD' ? false : true,
    debug: true,
    schemaDestination: './src/schema.graphql',
    sortSchema: true,
  },
  security: {
    expiresIn: '2m',
    refreshIn: '7d',
    bcryptSaltOrRound: 10,
    ClinetExpiresIn: '1M',
    ClinetRefreshIn: '1m',
  },
  s3: {
    publicBucket: 'quick-review',
    files: 'images/',
    quickReview: 'qr-code/',
    userImage: 'user-image/',
    templateSocialPost: 'temp-social-post',
    tempQR: 'temp-qr/',
  },
};
export const dataSource = {
  geoPluginUrl: {
    url: 'http://www.geoplugin.net/json.gp?ip=$$ipAddress$$',
  },
  locationUrl: {
    url: 'http://ip-api.com/json/$$ipAddress$$',
  },
  ipStackUrl: {
    url: 'https://api.ipstack.com/$$ipAddress$$?access_key=ac62819632432bab1c226bd67afec17a',
  },
};
export default (): Config => config;

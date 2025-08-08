const footerDataList = `<div style="background-color: #f7f7f7; border-radius: 14px;text-align: center; padding: 20px 5px;">
                         <div style="font-size: 14px;font-weight: 500;">
                              <span style="display: inline-block;"><img style="display: inline-block; width: 20px;margin-right: 10px;vertical-align: middle;" src="https://quick-review.s3.us-east-1.amazonaws.com/user-image/1742391568_16.png" alt="email" />support@quickhub.ai</span>
                              <span style="display: inline-block;margin: 0 20px;"><img style="display: inline-block; width: 20px;margin-right: 10px;vertical-align: middle;" src="https://quick-review.s3.us-east-1.amazonaws.com/user-image/1742391397_78.png" alt="email" />${process.env.QUICK_REVIEW_USA_PHONE_NUMBER}</span>
                              <span style="display: inline-block;"><img style="display: inline-block; width: 20px;margin-right: 10px;vertical-align: middle;" src="https://quick-review.s3.us-east-1.amazonaws.com/user-image/1742391397_92.png" alt="email" />${process.env.QUICK_REVIEW_IND_PHONE_NUMBER}</span>
                         </div>
                         
                         <p style="margin-bottom: 0;font-size: 14px;">© 2025 CloudPeak Technologies LLC. All rights reserved.</p>
                    </div>`;
const headerDataList = `
  <a href="${process.env.PORTAL_URL}" target="_blank" style="display: block;width: 100%;margin-bottom:20px;">
  <img style="margin-bottom:15px;border:none; display: block; width: 100%;" src="https://quick-review.s3.us-east-1.amazonaws.com/user-image/1742391395_40.png" alt="email" />
  </a>`;

exports.emailTemplates = {
  emailVerification: `<!DOCTYPE html>
<html>
     <head>
          <style type="text/css">
               @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300..700&display=swap');
               * {
                   font-family: 'Quicksand', sans-serif;
               }
           </style>
      </head>
      
     <div style="font-family: 'Quicksand', Helvetica, Arial, sans-serif;font-size:14px;color:#000000; font-size: 18px;line-height: 24px; font-weight: 500;">
     <div style="background-color:#eceff1;padding:20px;">
          <div style="max-width:640px;background-color:#fff;margin:0 auto;text-align:left;">               
                  ${headerDataList}
               <div style="padding:0 28px 28px 28px;">
                    <h3 style="font-size: 24px; font-weight: 600;color: #323952; text-align: center;margin-top: 40px; margin-bottom: 32px;">OTP Verification</h3>
                    <p style="margin-top:0px;margin-bottom:10px; font-weight: 500;margin-bottom: 24px;">Hi ###username###,</p>
                    
                    <p style="margin-top:0px;margin-bottom:20px;">To securely set up your password for Quick Hub, please use the following OTP (One-Time Password) to verify your email:</p>
                    <div style="margin-bottom: 28px; margin-top: 28px; letter-spacing: 10px;padding: 32px 0;text-align: center;color:#323952;width: 100%;border-radius: 14px;font-size: 35px;font-weight: 600;background-color: #F5F5F5;">###verificationCode###</div>
                    <p style="margin-top:0px;margin-bottom:20px">If you didn’t request this verification, please disregard this email.</p>
                    <p>Thank you for choosing Quick Hub!</p>
                    <p style="margin-bottom: 0;">Best regards,</p>
                    <p style="margin-top: 0; font-size: 16px; font-weight: 600; margin-bottom: 20px;">The Quick Hub Team</p>
                    ${footerDataList}
               </div>
          </div>
     </div>
     </div>
</html>`,
  emailVerificationSubject: 'Account Verification',
  passwordReset: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Reset Your Password</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 600px;
        margin: 40px auto;
        background-color: #ffffff;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }
      .header {
        background-color: #007bff;
        color: #ffffff;
        padding: 20px;
        text-align: center;
        font-size: 22px;
      }
      .content {
        padding: 30px;
      }
      .username {
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 10px;
        color: #333333;
      }
      .message {
        font-size: 16px;
        color: #555555;
        margin-bottom: 30px;
      }
      .button {
        display: inline-block;
        padding: 12px 24px;
        background-color: #007bff;
        color: #ffffff;
        text-decoration: none;
        border-radius: 5px;
        font-size: 16px;
      }
      .footer {
        margin-top: 30px;
        font-size: 14px;
        color: #999999;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">Password Reset Request</div>
      <div class="content">
        <div class="username">Hello, ###username###</div>
        <div class="message">
          We received a request to reset your password. If this was you, please click the button below to reset your password:
        </div>
        <div style="text-align: center;">
          <a class="button" href="###resetLink###" target="_blank">Reset Password</a>
        </div>
        <div class="footer">
          If you did not request this password reset, you can safely ignore this email.
        </div>
      </div>
    </div>
  </body>
</html>`,
  passwordResetSubject: `Password Reset Request for Your Account`,
};

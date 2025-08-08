export interface JwtDto {
  id: string;
  /**
   * Issued at
   */
  iat: number;
  /**
   * Expiration time
   */
  exp: number;

  packagePlanId: number;

  deviceId: string;
}

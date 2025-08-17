export interface shownOtp{
    id: string
    value: number
    transmissionTime: Date
    isVerified: boolean
    verificationTime?: Date
    timeToExpireInSeconds: number
}
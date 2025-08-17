export interface ShownCompany{
    id: number,
    arabicName: string,
    englishName: string,
    email: string,
    phoneNumber? : string,
    isEmailVerified: boolean,
    otpValue?: number,
    websiteUrl? : string
}
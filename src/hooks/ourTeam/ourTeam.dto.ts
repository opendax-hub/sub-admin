export type memberDto={
    memberInfo:{
        firstName: string;
        lastName: string;
        avatar: string;
        role: string;
        phoneNumber: string;
        email: string;
        website: string;
        sharing?: string;
        description?: string;
    },
    memberSocials:memberSocialDto[]
  

}
export type memberSocialDto = {id?: number,socialId:number, link:string};
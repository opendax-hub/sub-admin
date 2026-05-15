export type ourTeamApiResponse<T> = {
    httpStatusCode: number
    data?: T;
    errors?: error[];
  };
export type error = {
    errorMessage: string,
     errorCode: string,
}
export type social = {
    id:number,
    name: string,
}

export type member={
    id: number;
    firstName: string;
    lastName: string;
    avatar: string;
    role: string;
    phoneNumber: string;
    email: string;
    website: string;
    sharing?: string;
    description?: string;
}
export type memberSocial= {
       id: number;
       memberId: number;
       socialId: number;
       link:string;
       social:social
}
export type memberDetail={
    id: number;
    firstName: string;
    lastName: string;
    avatar: string;
    role: string;
    phoneNumber: string;
    email: string;
    website: string;
    sharing?: string;
    description?: string;
    memberSocials:  memberSocial[];
}

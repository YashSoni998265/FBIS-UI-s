
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  licenseNumber?: string;
}

export interface Form1Data {
  applicantName: string;
  applicantAddress: string;
  factoryName: string;
  factoryAddress: string;
  factoryDistrict: string;
  factoryTaluk: string;
  factoryVillage: string;
  ownerName: string;
  [key: string]: any; 
}

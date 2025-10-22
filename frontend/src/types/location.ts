export type IPData = {
  ip: string;
  city: string;
  region: string;
  country: string;
  loc: string;
  org: string;
  timezone: string;
};

export interface ICountry {
  id: number;
  name: string;
  code: string;
}

export interface IState {
  id: number;
  name: string;
  country: ICountry;
}

export interface ICity {
  id: number;
  name: string;
}

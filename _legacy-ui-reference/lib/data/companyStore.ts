export interface CompanyProfile {
  name: string;
  legalForm: string;
  vatNumber: string;
  email: string;
  phone: string;
  address: string;
  currency: string;
  defaultVatRate: number;
  paymentInstructions: string;
  legalFooter: string;
}

let companyMemory: CompanyProfile = {
  name: "Entreprise Demo SARL",
  legalForm: "SARL",
  vatNumber: "NINEA 0012345678 / RCCM SN-DKR-2024-B-1234",
  email: "contact@entreprise.com",
  phone: "+237 6 11 22 33 44",
  address: "Rue des Entreprises, Akwa, Douala - Cameroun",
  currency: "FCFA",
  defaultVatRate: 18,
  paymentInstructions: "Orange Money: +221 77 000 00 00 / Wave: +221 78 000 00 00 / RIB: SN123 01001 00000000000 45",
  legalFooter: "Entreprise Demo SARL - Capital de 1 000 000 FCFA - Registre du Commerce SN-DKR-2024-B-1234",
};

export function getCompanyProfile(): CompanyProfile {
  return companyMemory;
}

export function updateCompanyProfile(data: Partial<CompanyProfile>): CompanyProfile {
  companyMemory = {
    ...companyMemory,
    ...data,
  };
  return companyMemory;
}

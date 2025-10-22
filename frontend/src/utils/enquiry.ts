import { personalInfo, userKycDocument } from "@/interfaces/user";
import _ from "lodash";
export function hasProvidedRequiredInfo(
  user: personalInfo & Record<string, any>,
  checkyc: boolean = true
): boolean {
  const requiredFields: string[] = [
    "dob",
    "first_name",
    "gender",
    "house_number",
    "last_name",
    "phone_number",
    "postcode",
    "street",
    "city",
    "country",
  ];
  if ((user.usertype && user.usertype[0] === "user") || !checkyc) {
    requiredFields.pop();
  }
  const newUserArray = _.omit(user, ["usertype"]);
  // Check if all required fields are provided
  return requiredFields.every(
    (field) =>
      newUserArray[field] !== null &&
      newUserArray[field] !== undefined &&
      newUserArray[field] !== ""
  );
}

export function hasProvidedAllKycInfo(user: userKycDocument): boolean {
  console.log("user", user);
  const requiredFields: string[] = [
    "identity_type",
    "identity_card_no",
    "marital_status",
    "business_registration_number",
    "business_registration_certificate",
    "proof_of_address",
    "identity_card",
  ];
  return requiredFields.every(
    (field) =>
      user[field] !== null && user[field] !== undefined && user[field] !== ""
  );
}

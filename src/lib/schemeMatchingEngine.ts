import { schemes } from "@/data/schemes";

export function findEligibleSchemes(profile: any) {
  return schemes.filter((scheme) => {
    const { eligibility } = scheme;

    // Check age
    if (eligibility.minAge && profile.age < eligibility.minAge) return false;
    if (eligibility.maxAge && profile.age > eligibility.maxAge) return false;

    // Check income
    if (eligibility.minIncome && profile.income < eligibility.minIncome)
      return false;
    if (eligibility.maxIncome && profile.income > eligibility.maxIncome)
      return false;

    // Check state
    if (eligibility.states && eligibility.states.length > 0) {
      if (!eligibility.states.includes(profile.state)) return false;
    }

    // Check occupation
    if (eligibility.occupations && eligibility.occupations.length > 0) {
      if (!eligibility.occupations.includes(profile.occupation)) return false;
    }

    // Check gender
    if (eligibility.genders && eligibility.genders.length > 0) {
      if (!eligibility.genders.includes(profile.gender)) return false;
    }

    // Check category
    if (eligibility.categories && eligibility.categories.length > 0) {
      if (!eligibility.categories.includes(profile.category)) return false;
    }

    // Check disability
    if (eligibility.disabilities === true && !profile.disability) return false;

    return true;
  });
}

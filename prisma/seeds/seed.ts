import seedAmericanKennelClubs from "./american-kennel-club";
import seedAustralianNationalKennelCouncils from "./australian-national-kennel-council";
import seedBodies from "./body";
import { seedBreeds } from "./breed";
import { seedBreedMedia } from "./breed-media";
import seedBreedTypes from "./breed-type";
import seedCanadianKennelClubs from "./canadian-kennel-club";
import { prisma } from "./client";
import seedCoats from "./coat";
import seedColors from "./color";
import seedCountries from "./country";
import seedDiseases from "./disease";
import seedEars from "./ear";
import seedEyes from "./eye";
import seedFederationCynologiqueInternationales from "./federation-cynologique-internationale";
import seedHeads from "./head";
import seedJapanKennelClubs from "./japan-kennel-club";
import seedKennelClubs from "./kennel-club";
import seedLegs from "./leg";
import seedNewZealandKennelClubs from "./new-zealand-kennel-club";
import seedPatterns from "./pattern";
import seedRoles from "./role";
import seedSizes from "./size";
import seedStatuses from "./status";
import seedTails from "./tail";
import seedTheKennelClubs from "./the-kennel-club";
import seedUnitedKennelClubs from "./united-kennel-club";

async function main() {
  console.log("Starting seed...\n");
  await seedColors();
  await seedPatterns();
  await seedSizes();
  await seedStatuses();
  await seedBreedTypes();
  await seedRoles();
  await seedCountries();
  await seedKennelClubs();
  await seedCoats();
  await seedEars();
  await seedEyes();
  await seedHeads();
  await seedLegs();
  await seedTails();
  await seedBodies();
  await seedAmericanKennelClubs();
  await seedAustralianNationalKennelCouncils();
  await seedCanadianKennelClubs();
  await seedFederationCynologiqueInternationales();
  await seedNewZealandKennelClubs();
  await seedTheKennelClubs();
  await seedUnitedKennelClubs();
  await seedJapanKennelClubs();
  await seedDiseases();
  await seedBreeds();
  await seedBreedMedia();
  console.log("\nSeed complete.");
}

main()
  .catch((e) => {
    console.error("[FAIL]", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

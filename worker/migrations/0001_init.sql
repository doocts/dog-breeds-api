-- Auto-generated init file for Cloudflare D1

PRAGMA foreign_keys = OFF;
PRAGMA defer_foreign_keys = ON;

-- Drop existing tables
DROP TABLE IF EXISTS "_BreedToColor";
DROP TABLE IF EXISTS "_BreedToEar";
DROP TABLE IF EXISTS "_BreedToEye";
DROP TABLE IF EXISTS "_BreedToPattern";
DROP TABLE IF EXISTS "_BreedToTail";
DROP TABLE IF EXISTS "_BreedToDisease";
DROP TABLE IF EXISTS "AmericanKennelClub";
DROP TABLE IF EXISTS "AustralianNationalKennelCouncil";
DROP TABLE IF EXISTS "Body";
DROP TABLE IF EXISTS "Breed";
DROP TABLE IF EXISTS "BreedAlias";
DROP TABLE IF EXISTS "Disease";
DROP TABLE IF EXISTS "BreedMedia";
DROP TABLE IF EXISTS "CanadianKennelClub";
DROP TABLE IF EXISTS "Coat";
DROP TABLE IF EXISTS "Color";
DROP TABLE IF EXISTS "Country";
DROP TABLE IF EXISTS "KennelClub";
DROP TABLE IF EXISTS "Ear";
DROP TABLE IF EXISTS "Eye";
DROP TABLE IF EXISTS "FederationCynologiqueInternationale";
DROP TABLE IF EXISTS "Head";
DROP TABLE IF EXISTS "Leg";
DROP TABLE IF EXISTS "NewZealandKennelClub";
DROP TABLE IF EXISTS "Pattern";
DROP TABLE IF EXISTS "Role";
DROP TABLE IF EXISTS "Size";
DROP TABLE IF EXISTS "BreedType";
DROP TABLE IF EXISTS "Status";
DROP TABLE IF EXISTS "Tail";
DROP TABLE IF EXISTS "TheKennelClub";
DROP TABLE IF EXISTS "UnitedKennelClub";
DROP TABLE IF EXISTS "JapanKennelClub";

-- Recreate schema
-- CreateTable
CREATE TABLE "AmericanKennelClub" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "AustralianNationalKennelCouncil" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Body" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Breed" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "kana" TEXT,
    "slug" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT,
    "historyJa" TEXT,
    "historyEn" TEXT,
    "featuresJa" TEXT,
    "featuresEn" TEXT,
    "traitsJa" TEXT,
    "traitsEn" TEXT,
    "healthJa" TEXT,
    "healthEn" TEXT,
    "notesJa" TEXT,
    "notesEn" TEXT,
    "originJa" TEXT,
    "originEn" TEXT,
    "minWeight" REAL,
    "maxWeight" REAL,
    "minHeight" REAL,
    "maxHeight" REAL,
    "sizeSlug" TEXT,
    "kennelClubSizeSlug" TEXT,
    "countrySlug" TEXT,
    "roleSlug" TEXT,
    "bodySlug" TEXT,
    "headSlug" TEXT,
    "legSlug" TEXT,
    "breedTypeSlug" TEXT,
    "statusSlug" TEXT,
    "coatSlug" TEXT,
    "canadianKennelClubSlug" TEXT,
    "americanKennelClubSlug" TEXT,
    "australianNationalKennelCouncilSlug" TEXT,
    "newZealandKennelClubSlug" TEXT,
    "unitedKennelClubSlug" TEXT,
    "theKennelClubSlug" TEXT,
    "japanKennelClubSlug" TEXT,
    "federationCynologiqueInternationaleSlug" TEXT,
    "fciNumber" TEXT,
    "fciProvisional" TEXT,
    "lifeExpectancy" INTEGER,
    "isHumanReviewed" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TEXT,
    CONSTRAINT "Breed_sizeSlug_fkey" FOREIGN KEY ("sizeSlug") REFERENCES "Size" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_kennelClubSizeSlug_fkey" FOREIGN KEY ("kennelClubSizeSlug") REFERENCES "Size" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_countrySlug_fkey" FOREIGN KEY ("countrySlug") REFERENCES "Country" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_roleSlug_fkey" FOREIGN KEY ("roleSlug") REFERENCES "Role" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_bodySlug_fkey" FOREIGN KEY ("bodySlug") REFERENCES "Body" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_headSlug_fkey" FOREIGN KEY ("headSlug") REFERENCES "Head" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_legSlug_fkey" FOREIGN KEY ("legSlug") REFERENCES "Leg" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_breedTypeSlug_fkey" FOREIGN KEY ("breedTypeSlug") REFERENCES "BreedType" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_statusSlug_fkey" FOREIGN KEY ("statusSlug") REFERENCES "Status" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_coatSlug_fkey" FOREIGN KEY ("coatSlug") REFERENCES "Coat" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_canadianKennelClubSlug_fkey" FOREIGN KEY ("canadianKennelClubSlug") REFERENCES "CanadianKennelClub" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_americanKennelClubSlug_fkey" FOREIGN KEY ("americanKennelClubSlug") REFERENCES "AmericanKennelClub" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_australianNationalKennelCouncilSlug_fkey" FOREIGN KEY ("australianNationalKennelCouncilSlug") REFERENCES "AustralianNationalKennelCouncil" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_newZealandKennelClubSlug_fkey" FOREIGN KEY ("newZealandKennelClubSlug") REFERENCES "NewZealandKennelClub" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_unitedKennelClubSlug_fkey" FOREIGN KEY ("unitedKennelClubSlug") REFERENCES "UnitedKennelClub" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_theKennelClubSlug_fkey" FOREIGN KEY ("theKennelClubSlug") REFERENCES "TheKennelClub" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_japanKennelClubSlug_fkey" FOREIGN KEY ("japanKennelClubSlug") REFERENCES "JapanKennelClub" ("slug") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Breed_federationCynologiqueInternationaleSlug_fkey" FOREIGN KEY ("federationCynologiqueInternationaleSlug") REFERENCES "FederationCynologiqueInternationale" ("slug") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BreedAlias" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nameJa" TEXT,
    "nameEn" TEXT,
    "breedSlug" TEXT NOT NULL,
    CONSTRAINT "BreedAlias_breedSlug_fkey" FOREIGN KEY ("breedSlug") REFERENCES "Breed" ("slug") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Disease" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "kana" TEXT,
    "slug" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT,
    "sourceUrlEn" TEXT,
    "sourceUrlJa" TEXT,
    "sourceTitleEn" TEXT,
    "sourceTitleJa" TEXT,
    "sourceSiteNameEn" TEXT,
    "sourceSiteNameJa" TEXT
);

-- CreateTable
CREATE TABLE "BreedMedia" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "breedSlug" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'IMAGE',
    "url" TEXT NOT NULL,
    "altJa" TEXT,
    "altEn" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "BreedMedia_breedSlug_fkey" FOREIGN KEY ("breedSlug") REFERENCES "Breed" ("slug") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CanadianKennelClub" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Coat" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "kana" TEXT,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Color" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "kana" TEXT,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT,
    "hexCodes" TEXT
);

-- CreateTable
CREATE TABLE "Country" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT,
    "parentId" INTEGER,
    "isoCode" TEXT,
    "kana" TEXT,
    CONSTRAINT "Country_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Country" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "KennelClub" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT,
    "abbreviation" TEXT NOT NULL,
    "countrySlug" TEXT,
    CONSTRAINT "KennelClub_countrySlug_fkey" FOREIGN KEY ("countrySlug") REFERENCES "Country" ("slug") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Ear" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Eye" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT,
    "hexCodes" TEXT
);

-- CreateTable
CREATE TABLE "FederationCynologiqueInternationale" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT,
    "parentId" INTEGER,
    CONSTRAINT "FederationCynologiqueInternationale_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "FederationCynologiqueInternationale" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Head" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Leg" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "NewZealandKennelClub" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Pattern" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "kana" TEXT,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Role" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "kana" TEXT,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT,
    "parentId" INTEGER,
    CONSTRAINT "Role_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Role" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Size" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "BreedType" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Status" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "Tail" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "TheKennelClub" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "UnitedKennelClub" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "JapanKennelClub" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameJa" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionJa" TEXT
);

-- CreateTable
CREATE TABLE "_BreedToColor" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_BreedToColor_A_fkey" FOREIGN KEY ("A") REFERENCES "Breed" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_BreedToColor_B_fkey" FOREIGN KEY ("B") REFERENCES "Color" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_BreedToEar" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_BreedToEar_A_fkey" FOREIGN KEY ("A") REFERENCES "Breed" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_BreedToEar_B_fkey" FOREIGN KEY ("B") REFERENCES "Ear" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_BreedToEye" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_BreedToEye_A_fkey" FOREIGN KEY ("A") REFERENCES "Breed" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_BreedToEye_B_fkey" FOREIGN KEY ("B") REFERENCES "Eye" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_BreedToPattern" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_BreedToPattern_A_fkey" FOREIGN KEY ("A") REFERENCES "Breed" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_BreedToPattern_B_fkey" FOREIGN KEY ("B") REFERENCES "Pattern" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_BreedToTail" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_BreedToTail_A_fkey" FOREIGN KEY ("A") REFERENCES "Breed" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_BreedToTail_B_fkey" FOREIGN KEY ("B") REFERENCES "Tail" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_BreedToDisease" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_BreedToDisease_A_fkey" FOREIGN KEY ("A") REFERENCES "Breed" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_BreedToDisease_B_fkey" FOREIGN KEY ("B") REFERENCES "Disease" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "AmericanKennelClub_slug_key" ON "AmericanKennelClub"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "AmericanKennelClub_nameEn_key" ON "AmericanKennelClub"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "AmericanKennelClub_nameJa_key" ON "AmericanKennelClub"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "AustralianNationalKennelCouncil_slug_key" ON "AustralianNationalKennelCouncil"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "AustralianNationalKennelCouncil_nameEn_key" ON "AustralianNationalKennelCouncil"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "AustralianNationalKennelCouncil_nameJa_key" ON "AustralianNationalKennelCouncil"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Body_slug_key" ON "Body"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Body_nameEn_key" ON "Body"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Body_nameJa_key" ON "Body"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Breed_nameEn_key" ON "Breed"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Breed_nameJa_key" ON "Breed"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Breed_slug_key" ON "Breed"("slug");

-- CreateIndex
CREATE INDEX "Breed_sizeSlug_idx" ON "Breed"("sizeSlug");

-- CreateIndex
CREATE INDEX "Breed_kennelClubSizeSlug_idx" ON "Breed"("kennelClubSizeSlug");

-- CreateIndex
CREATE INDEX "Breed_countrySlug_idx" ON "Breed"("countrySlug");

-- CreateIndex
CREATE INDEX "Breed_roleSlug_idx" ON "Breed"("roleSlug");

-- CreateIndex
CREATE INDEX "Breed_bodySlug_idx" ON "Breed"("bodySlug");

-- CreateIndex
CREATE INDEX "Breed_headSlug_idx" ON "Breed"("headSlug");

-- CreateIndex
CREATE INDEX "Breed_legSlug_idx" ON "Breed"("legSlug");

-- CreateIndex
CREATE INDEX "Breed_breedTypeSlug_idx" ON "Breed"("breedTypeSlug");

-- CreateIndex
CREATE INDEX "Breed_statusSlug_idx" ON "Breed"("statusSlug");

-- CreateIndex
CREATE INDEX "Breed_coatSlug_idx" ON "Breed"("coatSlug");

-- CreateIndex
CREATE INDEX "Breed_canadianKennelClubSlug_idx" ON "Breed"("canadianKennelClubSlug");

-- CreateIndex
CREATE INDEX "Breed_americanKennelClubSlug_idx" ON "Breed"("americanKennelClubSlug");

-- CreateIndex
CREATE INDEX "Breed_australianNationalKennelCouncilSlug_idx" ON "Breed"("australianNationalKennelCouncilSlug");

-- CreateIndex
CREATE INDEX "Breed_newZealandKennelClubSlug_idx" ON "Breed"("newZealandKennelClubSlug");

-- CreateIndex
CREATE INDEX "Breed_unitedKennelClubSlug_idx" ON "Breed"("unitedKennelClubSlug");

-- CreateIndex
CREATE INDEX "Breed_theKennelClubSlug_idx" ON "Breed"("theKennelClubSlug");

-- CreateIndex
CREATE INDEX "Breed_japanKennelClubSlug_idx" ON "Breed"("japanKennelClubSlug");

-- CreateIndex
CREATE INDEX "Breed_federationCynologiqueInternationaleSlug_idx" ON "Breed"("federationCynologiqueInternationaleSlug");

-- CreateIndex
CREATE INDEX "BreedAlias_breedSlug_idx" ON "BreedAlias"("breedSlug");

-- CreateIndex
CREATE UNIQUE INDEX "Disease_nameEn_key" ON "Disease"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Disease_nameJa_key" ON "Disease"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Disease_slug_key" ON "Disease"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "BreedMedia_breedSlug_type_order_key" ON "BreedMedia"("breedSlug", "type", "order");

-- CreateIndex
CREATE UNIQUE INDEX "CanadianKennelClub_slug_key" ON "CanadianKennelClub"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "CanadianKennelClub_nameEn_key" ON "CanadianKennelClub"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "CanadianKennelClub_nameJa_key" ON "CanadianKennelClub"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Coat_slug_key" ON "Coat"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Coat_nameEn_key" ON "Coat"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Coat_nameJa_key" ON "Coat"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Color_slug_key" ON "Color"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Color_nameEn_key" ON "Color"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Color_nameJa_key" ON "Color"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Country_slug_key" ON "Country"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Country_nameEn_key" ON "Country"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Country_nameJa_key" ON "Country"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "KennelClub_slug_key" ON "KennelClub"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "KennelClub_nameEn_key" ON "KennelClub"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "KennelClub_nameJa_key" ON "KennelClub"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "KennelClub_abbreviation_key" ON "KennelClub"("abbreviation");

-- CreateIndex
CREATE UNIQUE INDEX "Ear_slug_key" ON "Ear"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Ear_nameEn_key" ON "Ear"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Ear_nameJa_key" ON "Ear"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Eye_slug_key" ON "Eye"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Eye_nameEn_key" ON "Eye"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Eye_nameJa_key" ON "Eye"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "FederationCynologiqueInternationale_slug_key" ON "FederationCynologiqueInternationale"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "FederationCynologiqueInternationale_nameEn_key" ON "FederationCynologiqueInternationale"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "FederationCynologiqueInternationale_nameJa_key" ON "FederationCynologiqueInternationale"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Head_slug_key" ON "Head"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Head_nameEn_key" ON "Head"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Head_nameJa_key" ON "Head"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Leg_slug_key" ON "Leg"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Leg_nameEn_key" ON "Leg"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Leg_nameJa_key" ON "Leg"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "NewZealandKennelClub_slug_key" ON "NewZealandKennelClub"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "NewZealandKennelClub_nameEn_key" ON "NewZealandKennelClub"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "NewZealandKennelClub_nameJa_key" ON "NewZealandKennelClub"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Pattern_slug_key" ON "Pattern"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Pattern_nameEn_key" ON "Pattern"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Pattern_nameJa_key" ON "Pattern"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Role_slug_key" ON "Role"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Role_nameEn_key" ON "Role"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Role_nameJa_key" ON "Role"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Size_slug_key" ON "Size"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Size_nameEn_key" ON "Size"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Size_nameJa_key" ON "Size"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "BreedType_slug_key" ON "BreedType"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "BreedType_nameEn_key" ON "BreedType"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "BreedType_nameJa_key" ON "BreedType"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Status_slug_key" ON "Status"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Status_nameEn_key" ON "Status"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Status_nameJa_key" ON "Status"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "Tail_slug_key" ON "Tail"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Tail_nameEn_key" ON "Tail"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "Tail_nameJa_key" ON "Tail"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "TheKennelClub_slug_key" ON "TheKennelClub"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "TheKennelClub_nameEn_key" ON "TheKennelClub"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "TheKennelClub_nameJa_key" ON "TheKennelClub"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "UnitedKennelClub_slug_key" ON "UnitedKennelClub"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "UnitedKennelClub_nameEn_key" ON "UnitedKennelClub"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "UnitedKennelClub_nameJa_key" ON "UnitedKennelClub"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "JapanKennelClub_slug_key" ON "JapanKennelClub"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "JapanKennelClub_nameEn_key" ON "JapanKennelClub"("nameEn");

-- CreateIndex
CREATE UNIQUE INDEX "JapanKennelClub_nameJa_key" ON "JapanKennelClub"("nameJa");

-- CreateIndex
CREATE UNIQUE INDEX "_BreedToColor_AB_unique" ON "_BreedToColor"("A", "B");

-- CreateIndex
CREATE INDEX "_BreedToColor_B_index" ON "_BreedToColor"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_BreedToEar_AB_unique" ON "_BreedToEar"("A", "B");

-- CreateIndex
CREATE INDEX "_BreedToEar_B_index" ON "_BreedToEar"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_BreedToEye_AB_unique" ON "_BreedToEye"("A", "B");

-- CreateIndex
CREATE INDEX "_BreedToEye_B_index" ON "_BreedToEye"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_BreedToPattern_AB_unique" ON "_BreedToPattern"("A", "B");

-- CreateIndex
CREATE INDEX "_BreedToPattern_B_index" ON "_BreedToPattern"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_BreedToTail_AB_unique" ON "_BreedToTail"("A", "B");

-- CreateIndex
CREATE INDEX "_BreedToTail_B_index" ON "_BreedToTail"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_BreedToDisease_AB_unique" ON "_BreedToDisease"("A", "B");

-- CreateIndex
CREATE INDEX "_BreedToDisease_B_index" ON "_BreedToDisease"("B");

PRAGMA foreign_keys = ON;
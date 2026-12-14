/*
  Warnings:

  - You are about to drop the `user` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'CHEF_CHANTIER', 'CONDUCTEUR', 'COMPTABLE', 'COLLABORATEUR', 'PARTICULIER');

-- CreateEnum
CREATE TYPE "StatutUtilisateur" AS ENUM ('ACTIF', 'DESACTIVE');

-- CreateEnum
CREATE TYPE "Permission" AS ENUM ('CATALOGUE', 'COMMANDES', 'SUIVI', 'STATISTIQUES', 'REAPPROVISIONNEMENT', 'INVENTAIRE', 'CORBEILLE', 'UTILISATEURS');

-- DropForeignKey
ALTER TABLE "account" DROP CONSTRAINT "account_userId_fkey";

-- DropForeignKey
ALTER TABLE "session" DROP CONSTRAINT "session_userId_fkey";

-- DropTable
DROP TABLE "user";

-- CreateTable
CREATE TABLE "utilisateurs" (
    "id" TEXT NOT NULL,
    "identifiant" TEXT NOT NULL,
    "nom_affichage" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'CHEF_CHANTIER',
    "statut" "StatutUtilisateur" NOT NULL DEFAULT 'ACTIF',
    "email" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "chantier_fixe_id" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "utilisateurs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chantiers" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "chantiers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "utilisateur_permissions" (
    "utilisateurId" TEXT NOT NULL,
    "permission" "Permission" NOT NULL,

    CONSTRAINT "utilisateur_permissions_pkey" PRIMARY KEY ("utilisateurId","permission")
);

-- CreateTable
CREATE TABLE "utilisateur_chantiers" (
    "utilisateurId" TEXT NOT NULL,
    "chantierId" TEXT NOT NULL,

    CONSTRAINT "utilisateur_chantiers_pkey" PRIMARY KEY ("utilisateurId","chantierId")
);

-- CreateIndex
CREATE UNIQUE INDEX "utilisateurs_identifiant_key" ON "utilisateurs"("identifiant");

-- CreateIndex
CREATE UNIQUE INDEX "utilisateurs_email_key" ON "utilisateurs"("email");

-- CreateIndex
CREATE INDEX "utilisateurs_role_idx" ON "utilisateurs"("role");

-- CreateIndex
CREATE INDEX "utilisateurs_statut_idx" ON "utilisateurs"("statut");

-- CreateIndex
CREATE INDEX "utilisateurs_chantier_fixe_id_idx" ON "utilisateurs"("chantier_fixe_id");

-- CreateIndex
CREATE INDEX "utilisateur_chantiers_chantierId_idx" ON "utilisateur_chantiers"("chantierId");

-- CreateIndex
CREATE INDEX "account_userId_idx" ON "account"("userId");

-- CreateIndex
CREATE INDEX "session_userId_idx" ON "session"("userId");

-- CreateIndex
CREATE INDEX "verification_identifier_idx" ON "verification"("identifier");

-- AddForeignKey
ALTER TABLE "utilisateurs" ADD CONSTRAINT "utilisateurs_chantier_fixe_id_fkey" FOREIGN KEY ("chantier_fixe_id") REFERENCES "chantiers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "utilisateur_permissions" ADD CONSTRAINT "utilisateur_permissions_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "utilisateurs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "utilisateur_chantiers" ADD CONSTRAINT "utilisateur_chantiers_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "utilisateurs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "utilisateur_chantiers" ADD CONSTRAINT "utilisateur_chantiers_chantierId_fkey" FOREIGN KEY ("chantierId") REFERENCES "chantiers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "utilisateurs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "utilisateurs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

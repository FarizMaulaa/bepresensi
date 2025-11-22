/*
  Warnings:

  - You are about to drop the column `clockOut` on the `presensi` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `presensi` DROP COLUMN `clockOut`,
    ADD COLUMN `location` VARCHAR(191) NULL;

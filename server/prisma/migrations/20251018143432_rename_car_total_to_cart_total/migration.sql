/*
  Warnings:

  - You are about to drop the column `carTotal` on the `Cart` table. All the data in the column will be lost.
  - Added the required column `cartTotal` to the `Cart` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Cart` DROP COLUMN `carTotal`,
    ADD COLUMN `cartTotal` DOUBLE NOT NULL;

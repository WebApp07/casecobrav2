"use server";

import { db } from "@/db";
import {
  CaseColor,
  CaseFinish,
  CaseMaterial,
  PhoneModel,
} from "@prisma/client";

export type SaveConfigArgs = {
  color: CaseColor;
  customColor?: string | null;
  finish: CaseFinish;
  material: CaseMaterial;
  model: PhoneModel;
  magsafeCharger: boolean;
  configId: string;
};

export async function saveConfig({
  color,
  customColor,
  finish,
  material,
  model,
  magsafeCharger,
  configId,
}: SaveConfigArgs) {
  await db.configuration.update({
    where: { id: configId },
    data: { color, customColor, finish, material, model, magsafeCharger },
  });
}

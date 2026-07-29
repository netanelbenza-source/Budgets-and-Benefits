import express from "express";
import { ReturnMiddlewre } from "./middlewere.js";
import { postBenefitBody, postBenefitparams } from "./schema.js";
import { GetRepo } from "../servers/serversMongo.js";
import { REPO } from "../repo/mongo.js";




export const soldier = express.Router();

soldier.post(
  "/:soldierid/benefits",
  ReturnMiddlewre(postBenefitBody, "body"),
  ReturnMiddlewre(postBenefitparams, "params"),
  (req, res, next) => {
    const record = {id:req.params,body:req.body}
    const repo = GetRepo(REPO)
    await repo.postSolder(record)


  },
);

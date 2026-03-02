import { Request, Response } from "express"
import {  convertServices } from "../services/convertServices"

export class convertController{
    
    async convertCoin(req:Request,res:Response){
    try{
        const convertService = new convertServices();
        const convert = await convertService.convertService(req.body)
        return res.status(200).json(convert)
    } catch (error:any){
        return res.status(400).json(error.message)
    }
}
}
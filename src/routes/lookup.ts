// src/routes/lookup.ts
import { Router, Request, Response } from "express";
import axios from "axios";
import { auth, db } from "../firebase";

const router = Router();

interface LookupRequestBody {
    key: string;
    value: string;
    lookupId: string | number;
}

router.post("/lookup-phone", async (req: Request, res: Response) => {
    try {
        // 🔓 Nessuna autenticazione
        const uid = "test-user";

        const { key, value, lookupId } = req.body;

        if (!key || !value || !lookupId) {
            return res.status(400).json({ error: "key, value, lookupId required" });
        }

        const rapidApiKey = process.env.RAPIDAPI_KEY;

        const response = await axios.post(
            "https://people-data-lookup.p.rapidapi.com/api/developer/phone",
            { key, value, lookupId: 56 },
            {
                headers: {
                    "Content-Type": "application/json",
                    "x-rapidapi-host": "people-data-lookup.p.rapidapi.com",
                    "x-rapidapi-key": rapidApiKey,
                },
            }
        );

        const result = response.data;

        await db
            .collection("users")
            .doc(uid)
            .collection("phoneLookups")
            .doc(String(lookupId))
            .set({
                key,
                value,
                lookupId,
                result,
                createdAt: new Date(),
            });

        return res.json({ success: true, result });
    } catch (err: any) {
        console.error(err.response?.data || err.message);
        return res.status(500).json({
            error: "Lookup failed",
            details: err.response?.data || err.message,
        });
    }
});

export default router;
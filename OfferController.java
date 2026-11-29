
package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/offers")
@CrossOrigin(origins = "*")
public class OfferController {

    @GetMapping
    public List<Map<String, Object>> getOffers() {

        List<Map<String, Object>> offers = new ArrayList<>();

        Map<String, Object> offer = new HashMap<>();

        offer.put("offerId", "OT-2026-0001");
        offer.put("candidateId", "CAND-001");
        offer.put("company", "Infosys");
        offer.put("role", "Java Developer");
        offer.put("ctc", 6);
        offer.put("status", "Pending Verification");

        offers.add(offer);

        return offers;
    }

    @GetMapping("/test")
    public String test() {
        return "OfferTrust Backend is Running!";
    }
}

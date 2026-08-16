import Campaign from "../models/Campaign.js";

export const getCampaigns = async (req, res) => {
    const campaigns = await Campaign.find({ user: req.user.id })
        .populate("template")
        .populate("contacts");

    res.json(campaigns);
};

export const createCampaign = async (req, res) => {
    const { name, template, contacts, scheduledAt } = req.body;

    const campaign = await Campaign.create({
        user: req.user.id,
        name,
        template,
        contacts,
        scheduledAt
    });

    res.status(201).json(campaign);
};

export const updateCampaign = async (req, res) => {
    const campaign = await Campaign.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(campaign);
};

export const deleteCampaign = async (req, res) => {
    await Campaign.findByIdAndDelete(req.params.id);

    res.json({
        message: "Campaign deleted"
    });
};
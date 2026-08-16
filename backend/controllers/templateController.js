import Template from "../models/Template.js";

export const getTemplates = async (req, res) => {
    const templates = await Template.find({ user: req.user.id });
    res.json(templates);
};

export const createTemplate = async (req, res) => {
    const { title, subject, body } = req.body;

    const template = await Template.create({
        user: req.user.id,
        title,
        subject,
        body
    });

    res.status(201).json(template);
};

export const updateTemplate = async (req, res) => {
    const template = await Template.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(template);
};

export const deleteTemplate = async (req, res) => {
    await Template.findByIdAndDelete(req.params.id);

    res.json({
        message: "Template deleted"
    });
};
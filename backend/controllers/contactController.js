import Contact from "../models/Contact.js";

export const getContacts = async (req, res) => {
    const contacts = await Contact.find({ user: req.user.id });

    res.json(contacts);
};

export const createContact = async (req, res) => {
    const { name, email } = req.body;

    const contact = await Contact.create({
        user: req.user.id,
        name,
        email
    });

    res.status(201).json(contact);
};

export const updateContact = async (req, res) => {
    const contact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(contact);
};

export const deleteContact = async (req, res) => {
    await Contact.findByIdAndDelete(req.params.id);

    res.json({
        message: "Contact deleted"
    });
};
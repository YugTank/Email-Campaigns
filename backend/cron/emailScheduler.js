import cron from "node-cron"
import Campaign from "../models/Campaign.js"
import transporter from "../config/mail.js"
import Log from "../models/Log.js"

const personalizeTemplate = (content, contact) => String(content || "")
    .replace(/{{name}}/g, contact.name || "")
    .replace(/{{email}}/g, contact.email || "");

cron.schedule("* * * * *", async () => {

    console.log("Checking Campaigns...");

    const campaigns = await Campaign.find({
        status: "Pending",
        scheduledAt: { $lte: new Date() }
    })
        .populate("template")
        .populate("contacts");

    for (const campaign of campaigns) {

        for (const contact of campaign.contacts) {

            try {

                const subject = personalizeTemplate(campaign.template.subject, contact);
                const body = personalizeTemplate(campaign.template.body, contact);

                await transporter.sendMail({
                    from: process.env.EMAIL_USER,
                    to: contact.email,
                    subject,
                    text: body
                });

                await Log.create({
                    campaign: campaign._id,
                    contact: contact._id,
                    status: "Success",
                    message: "Email Sent"
                });

            } catch (error) {

                await Log.create({
                    campaign: campaign._id,
                    contact: contact._id,
                    status: "Failed",
                    message: error.message
                });

            }

        }

        campaign.status = "Sent";
        await campaign.save();

    }

});

import Queue from "bull";

//#region src/worker.ts
const webhookQueue = new Queue("webhook-queue");
console.log("Worker is running...");
webhookQueue.process(async (job) => {
	console.log(`Processing job ${job.id}`);
	const { webhooks, payload } = job.data;
	await sendWebhooks(webhooks, payload);
	console.log(`Job ${job.id} completed`);
});
async function sendWebhooks(webhooks, payload) {
	for (const webhook of webhooks) try {
		console.log(`Sending webhook to ${webhook.url}`);
		await fetch(webhook.url, {
			method: "POST",
			headers: {
				"content-type": "application/json",
				"X-Webhook-Token": webhook.token
			},
			body: JSON.stringify(payload)
		});
		console.log(`Webhook sent to ${webhook.url}`);
	} catch (e) {
		console.error(`Failed to send webhook to ${webhook.url}`, e);
	}
}

//#endregion
export {  };
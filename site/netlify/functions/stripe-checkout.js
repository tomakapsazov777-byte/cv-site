const stripe = require("stripe")(process.env.STRIPE_SECRET);

exports.handler = async () => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: "Генерирано CV (PDF)"
            },
            unit_amount: 300
          },
          quantity: 1
        }
      ],
      success_url: "https://frabjous-taiyaki-c339cf.netlify.app/success.html",
      cancel_url: "https://frabjous-taiyaki-c339cf.netlify.app/cancel.html"
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ url: session.url })
    };
  } catch (error) {
    console.error("STRIPE ERROR:", error); // ⭐ Добавено логване
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
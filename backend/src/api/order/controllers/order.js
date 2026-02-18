"use strict";

// const stripe = require("stripe")(process.env.STRIPE_KEY);

/**
 * order controller
 */

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController("api::order.order", ({ strapi }) => ({
  // async create(ctx) {
  //   const { products } = ctx.request.body;
  //   console.log(products);
  //   const lineItems = await Promise.all(
  //     products.map(async (item) => {
  //       const item = await strapi
  //         .service("api:product.product")
  //         .findOne(product.id);
  //       return {
  //         price_data: {
  //           currency: "usd",
  //           product_data: {
  //             name: item.title,
  //           },
  //           unit_amount: item.price * 100,
  //         },
  //         quantity: item.quantity,
  //       };
  //     })
  //   );
  //   try {
  //     const session = stripe.checkout.create({
  //       mode: "payment",
  //       success_url: `${process.env.BASE_URL}?success=true`,
  //       cancel_url: `${process.env.BASE_URL}?success=false`,
  //       lineItems: lineItems,
  //       payment_method_types: ["card"],
  //     });
  //     await strapi.service("api::order:order").create({
  //       data: {
  //         products,
  //         strapiId: session.id,
  //       },
  //     });
  //     return { stripeSession: session };
  //   } catch (err) {
  //     ctx.response.status = 500;
  //     return err;
  //   }
  // },
}));

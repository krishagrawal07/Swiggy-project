const screens = {
  tracking: {
    title: "Standard tracking",
    note: "Baseline state before a delivery issue is detected.",
    left: "Keep the normal tracking experience familiar. Recovery appears only when it becomes useful.",
    right: "The order is visible in one shared timeline for customers, support, and operations.",
    html: `
      <span class="status-tag">ON SCHEDULE</span>
      <h3 class="eta">Arriving by 8:25 PM</h3>
      <p class="subtext">Your order is being prepared.</p>
      ${map()}
      ${timeline("The restaurant is preparing your food")}
      <button class="btn secondary" data-next="risk">Preview at-risk state</button>
    `
  },
  risk: {
    title: "At-risk update",
    note: "The risk model predicts a delay before the original ETA is breached.",
    left: "A proactive alert answers the first question immediately: when should the customer expect the order?",
    right: "The operational action is visible. The customer does not have to contact support just to know Swiggy is responding.",
    html: `
      <span class="status-tag warning">TAKING A LITTLE LONGER</span>
      <h3 class="eta">Now arriving by 8:35 PM</h3>
      <p class="subtext">Previously 8:25 PM</p>
      <div class="alert">
        <strong>The restaurant needs a little more time.</strong>
        <p>We're checking on your order and will update you if anything changes.</p>
      </div>
      ${timeline("We are checking with the restaurant")}
      <button class="btn" data-next="late">See late-delivery state</button>
      <button class="btn ghost" data-action="help">Get help</button>
    `
  },
  late: {
    title: "Late recovery",
    note: "The original ETA has passed, so self-serve resolution moves onto the tracking screen.",
    left: "The late state acknowledges the miss directly. Customers should not have to hunt through support menus.",
    right: "Options depend on live order state and policy eligibility. Delivery-partner safety is never traded for speed.",
    html: `
      <span class="status-tag danger">ORDER DELAYED</span>
      <h3 class="eta">Expected by 8:45 PM</h3>
      <p class="subtext">12 minutes later than originally promised</p>
      <div class="alert danger">
        <strong>Sorry, your order is delayed.</strong>
        <p>Your delivery partner is waiting at the restaurant. We are checking on the order now.</p>
      </div>
      <h4 class="action-title">What would you like to do?</h4>
      <button class="option" data-next="confirmed"><strong>Keep waiting</strong><small>We'll keep you updated and notify you as soon as your order moves.</small></button>
      <button class="option" data-action="chat"><strong>Chat with us</strong><small>Get help from support with the full order timeline attached.</small></button>
      <button class="option" data-next="options"><strong>View more options</strong><small>Check cancellation and refund eligibility.</small></button>
    `
  },
  options: {
    title: "Resolution options",
    note: "Cancellation is explained before confirmation, including refund amount and timing.",
    left: "Show policy outcomes before the customer commits. Eligibility is refreshed from the server at this step.",
    right: "This wireframe uses a full-refund scenario. Other orders may show different options based on pickup and payment state.",
    html: `
      <button class="btn ghost" data-next="late">&larr; Back to tracking</button>
      <h3>Choose a resolution</h3>
      <p class="subtext">You can continue waiting or cancel because the restaurant has not handed over your order yet.</p>
      <button class="option" data-next="confirmed"><strong>Keep waiting for the order</strong><small>Current estimate: by 8:45 PM</small></button>
      <div class="alert">
        <strong>Cancel with a full refund</strong>
        <p>&#8377;486 will be refunded to your original payment method within 3-5 business days.</p>
      </div>
      <button class="btn danger" data-action="cancel">Cancel order and refund &#8377;486</button>
      <button class="btn secondary" data-action="chat">Chat with us first</button>
    `
  },
  confirmed: {
    title: "Recovery confirmed",
    note: "After the customer chooses to wait, the app confirms the action and promises the next update.",
    left: "Closing the loop matters. Confirm the customer's choice and state exactly when the next update will arrive.",
    right: "Support sees this selection in the same recovery timeline if the customer reaches out later.",
    html: `
      <span class="status-tag warning">RECOVERY IN PROGRESS</span>
      <h3 class="eta">Expected by 8:45 PM</h3>
      <div class="alert success">
        <strong>We'll keep you posted.</strong>
        <p>We are checking with the restaurant. You'll get another update by 8:38 PM, or sooner if your order moves.</p>
      </div>
      ${timeline("Customer chose to keep waiting")}
      <button class="btn" data-next="feedback">Preview post-delivery feedback</button>
      <button class="btn ghost" data-action="chat">Chat with us</button>
    `
  },
  feedback: {
    title: "Post-delivery feedback",
    note: "A short, delay-specific question measures whether the recovery flow restored confidence.",
    left: "Ask one focused question while the experience is fresh. Keep the feedback step optional.",
    right: "Connect feedback to the reason code, delay length, offered options, and selected resolution.",
    html: `
      <span class="status-tag">DELIVERED</span>
      <h3>Your order was delivered</h3>
      <p class="subtext">Delivered at 8:42 PM</p>
      <div class="alert success">
        <strong>Thanks for your patience.</strong>
        <p>We know this took longer than expected.</p>
      </div>
      <h4>How helpful were our delay updates?</h4>
      <div class="rating-row">
        <button class="rating" data-rating="1">1</button><button class="rating" data-rating="2">2</button><button class="rating" data-rating="3">3</button><button class="rating" data-rating="4">4</button><button class="rating" data-rating="5">5</button>
      </div>
      <p class="subtext">1 = Not helpful &nbsp;&nbsp; 5 = Very helpful</p>
      <p class="form-message" id="feedbackMessage"></p>
      <button class="btn" data-action="submit-feedback">Submit feedback</button>
      <button class="btn ghost" data-next="tracking">Back to start</button>
    `
  },
  help: {
    title: "Help centre",
    note: "Customers can open contextual help from any tracking state.",
    left: "Keep help contextual to the active order. The most relevant actions appear before generic support categories.",
    right: "The header back button returns to the exact state that opened help.",
    html: `
      <span class="status-tag warning">ORDER SUPPORT</span>
      <h3>How can we help?</h3>
      <p class="subtext">Choose an option for order #SWG4816.</p>
      <button class="option" data-action="chat"><strong>Chat about this delay</strong><small>Start a conversation with the order timeline attached.</small></button>
      <button class="option" data-next="late"><strong>View delivery recovery options</strong><small>Keep waiting or check cancellation eligibility.</small></button>
      <button class="option" data-action="order-details"><strong>View order details</strong><small>See the restaurant, items, payment, and delivery address.</small></button>
      <button class="btn ghost" data-action="back">&larr; Back</button>
    `
  },
  chat: {
    title: "Support chat",
    note: "Support receives the order context automatically, reducing repeated explanations.",
    left: "Attach the delay reason, current ETA, and recovery history before the conversation starts.",
    right: "The customer can send a message or return to the prior screen without losing their place.",
    html: `
      <span class="status-tag warning">SUPPORT CHAT</span>
      <h3>We're here to help</h3>
      <p class="subtext">Order #SWG4816 context has been shared with support.</p>
      <div class="chat-window">
        <div class="message agent">Hi, I can see your order is delayed. We are checking with the restaurant now.</div>
        <div class="message agent">Would you like to keep waiting or review your resolution options?</div>
        <div class="message customer hidden" id="sentMessage">Please share the latest update on my order.</div>
      </div>
      <button class="btn" data-action="send-message">Send quick reply</button>
      <button class="btn secondary" data-next="options">Review resolution options</button>
      <button class="btn ghost" data-action="back">&larr; Back</button>
    `
  },
  details: {
    title: "Order details",
    note: "The order summary remains accessible while the customer is in recovery.",
    left: "Customers can confirm the active order without leaving the prototype journey.",
    right: "The same order identifier is carried into support and refund flows.",
    html: `
      <span class="status-tag">ORDER DETAILS</span>
      <h3>Spice Route Kitchen</h3>
      <div class="summary-card">
        <p><strong>1 x Paneer tikka bowl</strong><span>&#8377;329</span></p>
        <p><strong>1 x Masala lemonade</strong><span>&#8377;99</span></p>
        <p><strong>Taxes and delivery</strong><span>&#8377;58</span></p>
        <p class="summary-total"><strong>Total paid</strong><span>&#8377;486</span></p>
      </div>
      <div class="alert">
        <strong>Delivering to Home</strong>
        <p>12 Residency Road, Bengaluru</p>
      </div>
      <button class="btn" data-action="back">&larr; Back to help</button>
    `
  },
  cancelled: {
    title: "Cancellation confirmed",
    note: "The customer receives a clear refund confirmation and no longer sees delivery actions.",
    left: "Confirm the final state immediately. Show the amount, destination, and expected refund timing.",
    right: "Cancellation and refund details are recorded in the support timeline automatically.",
    html: `
      <span class="status-tag danger">ORDER CANCELLED</span>
      <h3>Your cancellation is confirmed</h3>
      <div class="alert success">
        <strong>Refund of &#8377;486 initiated</strong>
        <p>The amount will return to your original payment method within 3-5 business days.</p>
      </div>
      <div class="summary-card">
        <p><strong>Order</strong><span>#SWG4816</span></p>
        <p><strong>Refund status</strong><span>Initiated</span></p>
        <p><strong>Refund amount</strong><span>&#8377;486</span></p>
      </div>
      <button class="btn secondary" data-next="tracking">Return to prototype start</button>
    `
  },
  thanks: {
    title: "Feedback submitted",
    note: "The journey closes with a lightweight acknowledgement.",
    left: "Acknowledge the response and avoid adding more steps after submission.",
    right: "The selected rating is recorded with delay duration and recovery actions for analysis.",
    html: `
      <span class="status-tag">FEEDBACK SAVED</span>
      <h3>Thanks for your feedback</h3>
      <div class="alert success">
        <strong>Your response has been recorded.</strong>
        <p>It will help improve delivery updates for future orders.</p>
      </div>
      <button class="btn" data-next="tracking">Return to prototype start</button>
    `
  }
};

let currentScreen = "tracking";
let screenHistory = [];
let selectedRating = null;

function map() {
  return `<div class="map"><div class="road one"></div><div class="road two"></div><div class="route"></div><i class="pin restaurant"></i><i class="pin customer"></i></div>`;
}

function timeline(current) {
  return `<ul class="timeline">
    <li class="done">Order confirmed</li>
    <li class="done">Restaurant accepted your order</li>
    <li class="current">${current}</li>
    <li>Delivery partner pickup</li>
    <li>Delivery</li>
  </ul>`;
}

function render(screenId, addToHistory = true) {
  const screen = screens[screenId];
  if (!screen) return;
  if (addToHistory && screenId !== currentScreen) screenHistory.push(currentScreen);
  currentScreen = screenId;
  document.getElementById("screenTitle").textContent = screen.title;
  document.getElementById("screenNote").textContent = screen.note;
  document.getElementById("leftNote").querySelector("p").textContent = screen.left;
  document.getElementById("rightNote").querySelector("p").textContent = screen.right;
  document.getElementById("screenContent").innerHTML = screen.html;

  document.querySelectorAll(".scenario").forEach((button) => {
    button.classList.toggle("active", button.dataset.screen === screenId);
  });
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-screen], [data-next]");
  if (!target) return;
  render(target.dataset.screen || target.dataset.next);
});

document.addEventListener("click", (event) => {
  const rating = event.target.closest("[data-rating]");
  if (!rating) return;
  selectedRating = rating.dataset.rating;
  document.querySelectorAll(".rating").forEach((button) => button.classList.remove("selected"));
  rating.classList.add("selected");
  document.getElementById("feedbackMessage").textContent = `Rating selected: ${selectedRating} out of 5`;
});

document.addEventListener("click", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  const action = actionTarget.dataset.action;
  if (action === "back") {
    render(screenHistory.pop() || "tracking", false);
  }
  if (action === "help") render("help");
  if (action === "chat") render("chat");
  if (action === "order-details") render("details");
  if (action === "cancel") render("cancelled");
  if (action === "send-message") {
    document.getElementById("sentMessage").classList.remove("hidden");
    actionTarget.textContent = "Reply sent";
    actionTarget.disabled = true;
  }
  if (action === "submit-feedback") {
    const message = document.getElementById("feedbackMessage");
    if (!selectedRating) {
      message.textContent = "Select a rating before submitting.";
      message.classList.add("error");
      return;
    }
    render("thanks");
  }
});

render("tracking", false);

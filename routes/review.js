const express = require("express");
const router = express.Router({ mergeParams: true });
const { isLoggedIn,isReviewAuthor } = require("../middleware");

const wrapAsync = require("../utils/wrapAsync");

const reviewController = require("../controllers/reviews");
// =========================
// CREATE REVIEW
// POST /listings/:id/reviews
// =========================
router.post(
    "/",
    isLoggedIn,
    wrapAsync(reviewController.createReview)
);
// =========================
// DELETE REVIEW
// DELETE /listings/:id/reviews/:reviewId
router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);

module.exports = router;
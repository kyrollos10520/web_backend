export const ORDER_STATUSES = [
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled"
];

export const canTransitionOrderStatus = (currentStatus, newStatus) => {
    if (currentStatus === newStatus) {
        return false;
    }

    if (currentStatus === "Processing") {
        return newStatus === "Shipped" || newStatus === "Cancelled";
    }

    if (currentStatus === "Shipped") {
        return newStatus === "Delivered";
    }

    return false;
};

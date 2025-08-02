import React from 'react';

const statusStyles = {
    success: { color: 'green' },
    pending: { color: 'orange' },
    failed: { color: 'red' },
};

const statusMessages = {
    success: 'Payment Successful',
    pending: 'Payment Pending',
    failed: 'Payment Failed',
};

function PaymentStatus({ status }) {
    const style = statusStyles[status] || {};
    const message = statusMessages[status] || 'Unknown Status';

    return (
        <div style={{ padding: '1rem', ...style }}>
            <strong>{message}</strong>
        </div>
    );
}

export default PaymentStatus;
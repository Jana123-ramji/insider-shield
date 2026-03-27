// DLP Logic to evaluate risk and make a decision

/**
 * Evaluates the risk score and returns a decision.
 * Rule: if risk > 70 => BLOCK action.
 * @param {number} riskScore - The risk score (0-100)
 * @returns {string} - 'ALLOWED' or 'BLOCKED'
 */
const evaluateRisk = (riskScore) => {
    if (riskScore > 70) {
        return 'BLOCKED';
    }
    return 'ALLOWED';
};

module.exports = {
    evaluateRisk
};

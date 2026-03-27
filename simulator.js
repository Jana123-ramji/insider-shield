const axios = require('axios');

const API_URL = 'http://localhost:4000/api/activity';

const users = [
    { name: 'alice_dev', role: 'Employee', actions: ['Code Commit', 'File Download', 'Login', 'Access Database'] },
    { name: 'bob_manager', role: 'Manager', actions: ['Team Review', 'File Download', 'Approval', 'Access Internal Docs'] },
    { name: 'charlie_hr', role: 'Employee', actions: ['Payroll Access', 'Login', 'Download Report'] },
    { name: 'dave_admin', role: 'Admin', actions: ['System Config', 'User Delete', 'Access Confidential Area', 'View Dashboard'] },
    { name: 'eve_md', role: 'MD', actions: ['View Strategy', 'Access Executive Docs', 'Confidential File Access'] }
];

const sendActivity = async () => {
    const userObj = users[Math.floor(Math.random() * users.length)];
    const action = userObj.actions[Math.floor(Math.random() * userObj.actions.length)];
    
    // Generate risk score: 10-100
    // Higher probability of low risk, but occasionally high risk
    let riskScore = Math.floor(Math.random() * 60) + 10;
    
    // Simulate "Insider Threat" behavior occasionally
    if (Math.random() > 0.8) {
        riskScore = Math.floor(Math.random() * 40) + 60; // 60-100 range
    }

    try {
        const response = await axios.post(API_URL, {
            user: userObj.name,
            role: userObj.role,
            action: action,
            riskScore: riskScore
        });
        console.log(`[Simulator] Sent (${userObj.name} - ${action} - Risk: ${riskScore}) => Decision: ${response.data.log.decision}`);
    } catch (error) {
        console.error('[Simulator] Error sending activity:', error.message);
    }
};

console.log('Starting Enhanced InsiderShield Simulator (RBAC Enabled)...');
setInterval(sendActivity, 2000); // Every 2 seconds

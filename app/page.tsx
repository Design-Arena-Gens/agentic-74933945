export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      backgroundColor: '#f5f5f5'
    }}>
      <div style={{
        maxWidth: '800px',
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '40px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ fontSize: '32px', marginBottom: '16px', color: '#25D366' }}>
          📱 WhatsApp Inventory & Order Bot
        </h1>

        <p style={{ fontSize: '18px', color: '#666', marginBottom: '32px' }}>
          Connect your WhatsApp to Google Sheets for real-time order and inventory tracking
        </p>

        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Features</h2>
          <ul style={{ lineHeight: '1.8', color: '#444' }}>
            <li>✅ Check order status by order ID</li>
            <li>✅ Query inventory levels and location</li>
            <li>✅ Real-time data from Google Sheets</li>
            <li>✅ Secure webhook integration with Twilio</li>
          </ul>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Setup Instructions</h2>

          <h3 style={{ fontSize: '18px', marginBottom: '8px', marginTop: '20px' }}>1. Google Sheets Setup</h3>
          <p style={{ color: '#666', marginBottom: '12px' }}>Create a Google Sheet with two tabs:</p>

          <div style={{ backgroundColor: '#f9f9f9', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
            <strong>Orders Tab:</strong>
            <table style={{ width: '100%', marginTop: '8px', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#e9e9e9' }}>
                  <th style={{ padding: '8px', border: '1px solid #ddd' }}>Order ID</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd' }}>Customer Name</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd' }}>Status</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd' }}>Items</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>12345</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>John Doe</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>Shipped</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>Laptop x1</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>2025-01-15</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ backgroundColor: '#f9f9f9', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
            <strong>Inventory Tab:</strong>
            <table style={{ width: '100%', marginTop: '8px', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#e9e9e9' }}>
                  <th style={{ padding: '8px', border: '1px solid #ddd' }}>Item Name</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd' }}>SKU</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd' }}>Quantity</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd' }}>Location</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>Laptop</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>LAP-001</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>25</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>Warehouse A</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 style={{ fontSize: '18px', marginBottom: '8px', marginTop: '20px' }}>2. Google Service Account</h3>
          <ol style={{ color: '#666', lineHeight: '1.8' }}>
            <li>Create a service account in Google Cloud Console</li>
            <li>Enable Google Sheets API</li>
            <li>Share your spreadsheet with the service account email</li>
            <li>Download the JSON credentials</li>
          </ol>

          <h3 style={{ fontSize: '18px', marginBottom: '8px', marginTop: '20px' }}>3. Twilio Setup</h3>
          <ol style={{ color: '#666', lineHeight: '1.8' }}>
            <li>Sign up for Twilio</li>
            <li>Enable WhatsApp Sandbox or get approved WhatsApp number</li>
            <li>Configure webhook URL: <code style={{ backgroundColor: '#f0f0f0', padding: '2px 6px', borderRadius: '4px' }}>https://your-domain.vercel.app/api/webhook</code></li>
          </ol>

          <h3 style={{ fontSize: '18px', marginBottom: '8px', marginTop: '20px' }}>4. Environment Variables</h3>
          <p style={{ color: '#666', marginBottom: '8px' }}>Set these in Vercel:</p>
          <pre style={{
            backgroundColor: '#2d2d2d',
            color: '#f8f8f2',
            padding: '16px',
            borderRadius: '8px',
            overflow: 'auto',
            fontSize: '14px'
          }}>
{`TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
GOOGLE_SHEETS_SPREADSHEET_ID=your_spreadsheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-email@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=your_private_key`}
          </pre>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>WhatsApp Commands</h2>
          <div style={{ backgroundColor: '#f9f9f9', padding: '16px', borderRadius: '8px' }}>
            <p><strong>help</strong> - Show available commands</p>
            <p><strong>order [ID]</strong> - Check order status (e.g., "order 12345")</p>
            <p><strong>inventory [item]</strong> - Check inventory (e.g., "inventory laptop")</p>
          </div>
        </div>

        <div style={{
          padding: '16px',
          backgroundColor: '#e8f5e9',
          borderLeft: '4px solid #25D366',
          borderRadius: '4px'
        }}>
          <p style={{ margin: 0, color: '#2e7d32' }}>
            <strong>Status:</strong> Webhook endpoint is active at <code>/api/webhook</code>
          </p>
        </div>
      </div>
    </div>
  );
}

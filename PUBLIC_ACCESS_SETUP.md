# 🌐 Public Access Setup Guide

## Your Network Information
- **Local IP:** 10.28.47.130
- **Public IPv4:** 117.99.207.32
- **Public IPv6:** 2401:4900:60ed:14bc:f814:a7ec:d169:f917
- **Tunnel Port:** 4000

## 🚀 Making Your AI Model Publicly Accessible

### Step 1: Router Configuration (Port Forwarding)

**Access your router:**
1. Open browser and go to: `http://192.168.1.1` or `http://10.0.0.1`
2. Login with admin credentials
3. Look for "Port Forwarding" or "Virtual Server" settings

**Configure Port Forwarding:**
- **Service Name:** AI Model Tunnel
- **External Port:** 4000
- **Internal IP:** 10.28.47.130
- **Internal Port:** 4000
- **Protocol:** TCP
- **Status:** Enabled

### Step 2: Firewall Configuration

**Windows Firewall:**
```cmd
netsh advfirewall firewall add rule name="AI Model Tunnel" dir=in action=allow protocol=TCP localport=4000
```

**macOS Firewall:**
```bash
sudo pfctl -f /etc/pf.conf
```

### Step 3: Test Public Access

**Your Public URLs:**
- **IPv4:** http://117.99.207.32:4000
- **IPv6:** http://[2401:4900:60ed:14bc:f814:a7ec:d169:f917]:4000

**Test Commands:**
```bash
# Test IPv4 access
curl "http://117.99.207.32:4000/health"

# Test IPv6 access
curl "http://[2401:4900:60ed:14bc:f814:a7ec:d169:f917]:4000/health"
```

### Step 4: Share Your AI Model

**Public Access URLs:**
- **Main URL:** http://117.99.207.32:4000
- **API Endpoint:** http://117.99.207.32:4000/api/prompt

**Share with anyone:**
- Anyone can access: `http://117.99.207.32:4000`
- No authentication required
- Direct access to your AI model

## 🔧 Alternative: Dynamic DNS (Recommended)

### Option 1: No-IP (Free)
1. Sign up at: https://www.noip.com/
2. Create hostname: `yourname.ddns.net`
3. Install No-IP client on your computer
4. Your public URL becomes: `http://yourname.ddns.net:4000`

### Option 2: DuckDNS (Free)
1. Sign up at: https://www.duckdns.org/
2. Create subdomain: `yourname.duckdns.org`
3. Your public URL becomes: `http://yourname.duckdns.org:4000`

## 🛡️ Security Considerations

### Basic Security
- Your AI model is now publicly accessible
- Consider adding rate limiting
- Monitor usage and logs
- Consider adding basic authentication if needed

### Advanced Security
- Use HTTPS with SSL certificate
- Implement API key authentication
- Add request rate limiting
- Monitor and log all requests

## 📱 Mobile Access

**Mobile users can access:**
- `http://117.99.207.32:4000` (from any device)
- Works on phones, tablets, computers
- No app installation required

## 🌍 Global Access

**Your AI model is now accessible from:**
- Any country
- Any device
- Any network
- 24/7 availability (when your computer is on)

## 🔄 Keeping It Running

**To keep your AI model always accessible:**
1. Keep your computer running
2. Keep the tunnel process running
3. Consider using a VPS for 24/7 access
4. Set up automatic restart scripts

## 📊 Monitoring

**Check if your service is running:**
```bash
# Check local status
curl "http://localhost:4000/health"

# Check public status
curl "http://117.99.207.32:4000/health"
```

**Monitor usage:**
- Check router logs
- Monitor network traffic
- Set up alerts for high usage

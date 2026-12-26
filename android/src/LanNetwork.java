package cn.cloudcourier.ielts;

import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InterfaceAddress;
import java.net.NetworkInterface;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.util.Enumeration;
import java.util.Locale;

/** A directly attached, private IPv4 subnet. No hostnames, DNS or routed addresses. */
final class LanNetwork {
    final NetworkInterface nic;
    final InetAddress local, broadcast;
    final int mask, localNumber;
    private LanNetwork(NetworkInterface nic, InterfaceAddress a) {
        this.nic = nic;
        local = a.getAddress();
        broadcast = a.getBroadcast();
        mask = ~0 << (32 - a.getNetworkPrefixLength());
        localNumber = number(local);
    }
    private static int number(InetAddress address) {
        byte[] b = address.getAddress();
        return (b[0]&255)<<24 | (b[1]&255)<<16 | (b[2]&255)<<8 | (b[3]&255);
    }
    static InetAddress parse(String input) {
        if (input == null || input.length() > 24) return null;
        String[] pieces = input.trim().split("\\.", -1);
        if (pieces.length != 4) return null;
        byte[] address = new byte[4];
        for (int i=0; i<4; i++) {
            if (!pieces[i].matches("0|[1-9][0-9]{0,2}")) return null;
            int n = Integer.parseInt(pieces[i]);
            if (n > 255) return null;
            address[i] = (byte)n;
        }
        try {
            InetAddress result = InetAddress.getByAddress(address);
            return result.isSiteLocalAddress() ? result : null;
        } catch (UnknownHostException e) { return null; }
    }
    boolean peer(InetAddress address) {
        if (!(address instanceof Inet4Address) || !address.isSiteLocalAddress()) return false;
        int other = number(address);
        int host = other & ~mask;
        return other != localNumber && ((other ^ localNumber) & mask) == 0 && host != 0 && host != ~mask;
    }
    // Prefer Wi-Fi, then hotspot or Ethernet. Do not report cellular or VPN addresses.
    static LanNetwork select(InetAddress peer) throws SocketException {
        Enumeration<NetworkInterface> interfaces = NetworkInterface.getNetworkInterfaces();
        LanNetwork best = null;
        int rank = -1;
        while (interfaces != null && interfaces.hasMoreElements()) {
            NetworkInterface nic = interfaces.nextElement();
            String name = nic.getName().toLowerCase(Locale.ROOT);
            int r;
            if (name.startsWith("wlan") || name.startsWith("wifi") || name.startsWith("swlan")) r = 3;
            else if (name.startsWith("ap") || name.startsWith("softap") || name.startsWith("bridge")
                    || name.startsWith("br") || name.startsWith("hotspot")) r = 2;
            else if (name.startsWith("eth") || name.startsWith("en") || name.startsWith("rndis")
                    || name.startsWith("usb") || name.startsWith("p2p")) r = 1;
            else continue;
            for (InterfaceAddress address : nic.getInterfaceAddresses()) {
                InetAddress ip = address.getAddress();
                if (!(ip instanceof Inet4Address) || !ip.isSiteLocalAddress()) continue;
                int prefix = address.getNetworkPrefixLength();
                if (prefix < 8 || prefix > 30) continue;
                LanNetwork network = new LanNetwork(nic, address);
                if ((peer == null || network.peer(peer)) && r > rank) {
                    best = network;
                    rank = r;
                }
            }
        }
        return best;
    }
}

export interface Switch {
  id: number;
  switch_node_ip: string;
  switch_node_mac: string;
}

export interface Router {
  id: number;
  manufacturer: string;
  model: string;
  country: string;
  serial_number: string;
  category: string;
  power_status: 'on' | 'off';
  switch_node_id: number;
  position_in_switch: number;
  wireless_ssid_24ghz: string | null;
  wireless_ssid_5ghz: string | null;
  wireless_ssid_6ghz: string | null;
  wireless_password: string;
  security_types: string; // JSON string stored in DB, we will parse it
  admin_page_url: string;
  admin_page_username: string;
  admin_page_password: string;
}

export interface WifiNetwork {
  ssid: string;
  bssid: string;
  signal: string;
  authentication: string;
  radio_type: string;
  band: string;
  channel: string;
}

export interface User {
  id: number;
  email: string;
  role: 'admin' | 'user';
}

export interface WifiStatus {
  connected: boolean;
  details: {
    ssid: string;
    bssid?: string;
    signal?: string;
    authentication?: string;
    radio_type?: string;
    band?: string;
    channel?: string;
  } | null;
}
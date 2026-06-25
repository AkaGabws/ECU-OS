const mockData = {
  speed: 120,
  rpm: 4500,
  gear: 4,
  engineTemp: 92,
  batteryVoltage: 13.8,
  fuelPercent: 65,
  range: 420,
  avgConsumption: 12.5, // km/L
  instantConsumption: 9.8,
  efficiency: 78, // percentual 0-100
  consumptionHistory: [11.2, 12.0, 13.1, 10.8, 12.5],
  trip: {
    distanceRemaining: 180, // km
    eta: '2h 15min',
    costEstimated: 45.80,
    consumptionPredicted: 14.2,
  },
  weather: {
    condition: 'Ensolarado',
    temp: 28,
    icon: '☀️',
  },
  music: {
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
  },
  sensors: {
    throttlePosition: 32,
    o2Voltage: 0.45,
    intakeTemp: 35,
    coolantTemp: 92,
    fuelPressure: 3.5,
    engineLoad: 45,
  },
  diagnostics: {
    checkEngine: false,
    codes: [],
  },
};

export default mockData;
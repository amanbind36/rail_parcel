import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Train from './models/Train.js';

dotenv.config();

const trains = [
  {
    trainNumber: '12951',
    trainName: 'Mumbai Central - New Delhi Tejas Rajdhani Express',
    maxParcelWeightKg: 4000,
    availableWeightKg: 4000,
    status: 'Scheduled',
    route: [
      { stationCode: 'MMCT', stationName: 'Mumbai Central', distanceFromOriginKm: 0 },
      { stationCode: 'BVI', stationName: 'Borivali', distanceFromOriginKm: 30 },
      { stationCode: 'ST', stationName: 'Surat', distanceFromOriginKm: 263 },
      { stationCode: 'BRC', stationName: 'Vadodara Jn', distanceFromOriginKm: 392 },
      { stationCode: 'RTM', stationName: 'Ratlam Jn', distanceFromOriginKm: 653 },
      { stationCode: 'NAD', stationName: 'Nagda Jn', distanceFromOriginKm: 695 },
      { stationCode: 'KOTA', stationName: 'Kota Jn', distanceFromOriginKm: 920 },
      { stationCode: 'NDLS', stationName: 'New Delhi', distanceFromOriginKm: 1384 },
    ],
  },
  {
    trainNumber: '12301',
    trainName: 'Howrah - New Delhi Rajdhani Express (Via Gaya)',
    maxParcelWeightKg: 4000,
    availableWeightKg: 4000,
    status: 'Scheduled',
    route: [
      { stationCode: 'HWH', stationName: 'Howrah Jn', distanceFromOriginKm: 0 },
      { stationCode: 'ASN', stationName: 'Asansol Jn', distanceFromOriginKm: 200 },
      { stationCode: 'DHN', stationName: 'Dhanbad Jn', distanceFromOriginKm: 259 },
      { stationCode: 'PNME', stationName: 'Parasnath', distanceFromOriginKm: 306 },
      { stationCode: 'GAYA', stationName: 'Gaya Jn', distanceFromOriginKm: 458 },
      { stationCode: 'DDU', stationName: 'Pt Deen Dayal Upadhyaya Jn', distanceFromOriginKm: 661 },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Jn', distanceFromOriginKm: 813 },
      { stationCode: 'CNB', stationName: 'Kanpur Central', distanceFromOriginKm: 1008 },
      { stationCode: 'NDLS', stationName: 'New Delhi', distanceFromOriginKm: 1449 },
    ],
  },
  {
    trainNumber: '12621',
    trainName: 'Tamil Nadu Express',
    maxParcelWeightKg: 4500,
    availableWeightKg: 4500,
    status: 'Scheduled',
    route: [
      { stationCode: 'MAS', stationName: 'MGR Chennai Central', distanceFromOriginKm: 0 },
      { stationCode: 'BZA', stationName: 'Vijayawada Jn', distanceFromOriginKm: 431 },
      { stationCode: 'KMT', stationName: 'Khammam', distanceFromOriginKm: 530 },
      { stationCode: 'WL', stationName: 'Warangal', distanceFromOriginKm: 638 },
      { stationCode: 'BPQ', stationName: 'Balharshah', distanceFromOriginKm: 880 },
      { stationCode: 'NGP', stationName: 'Nagpur', distanceFromOriginKm: 1091 },
      { stationCode: 'ET', stationName: 'Itarsi Jn', distanceFromOriginKm: 1388 },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', distanceFromOriginKm: 1487 },
      { stationCode: 'VGLJ', stationName: 'Veerangana Laxmibai Jhansi', distanceFromOriginKm: 1778 },
      { stationCode: 'GWL', stationName: 'Gwalior Jn', distanceFromOriginKm: 1875 },
      { stationCode: 'AGC', stationName: 'Agra Cantt', distanceFromOriginKm: 1993 },
      { stationCode: 'NZM', stationName: 'Hazrat Nizamuddin', distanceFromOriginKm: 2180 },
      { stationCode: 'NDLS', stationName: 'New Delhi', distanceFromOriginKm: 2188 },
    ],
  },
  {
    trainNumber: '12149',
    trainName: 'Pune - Danapur Express',
    maxParcelWeightKg: 4000,
    availableWeightKg: 4000,
    status: 'Scheduled',
    route: [
      { stationCode: 'PUNE', stationName: 'Pune Jn', distanceFromOriginKm: 0 },
      { stationCode: 'DD', stationName: 'Daund Jn', distanceFromOriginKm: 76 },
      { stationCode: 'ANG', stationName: 'Ahmadnagar', distanceFromOriginKm: 160 },
      { stationCode: 'MMR', stationName: 'Manmad Jn', distanceFromOriginKm: 313 },
      { stationCode: 'BSL', stationName: 'Bhusaval Jn', distanceFromOriginKm: 497 },
      { stationCode: 'KNW', stationName: 'Khandwa', distanceFromOriginKm: 620 },
      { stationCode: 'ET', stationName: 'Itarsi Jn', distanceFromOriginKm: 804 },
      { stationCode: 'JBP', stationName: 'Jabalpur', distanceFromOriginKm: 1049 },
      { stationCode: 'KTE', stationName: 'Katni', distanceFromOriginKm: 1139 },
      { stationCode: 'STA', stationName: 'Satna', distanceFromOriginKm: 1238 },
      { stationCode: 'DDU', stationName: 'Pt Deen Dayal Upadhyaya Jn', distanceFromOriginKm: 1551 },
      { stationCode: 'BXR', stationName: 'Buxar', distanceFromOriginKm: 1645 },
      { stationCode: 'ARA', stationName: 'Ara Jn', distanceFromOriginKm: 1713 },
      { stationCode: 'DNR', stationName: 'Danapur', distanceFromOriginKm: 1753 },
    ],
  },
  {
    trainNumber: '12009',
    trainName: 'Mumbai Central - Ahmedabad Shatabdi Express',
    maxParcelWeightKg: 2500,
    availableWeightKg: 2500,
    status: 'Scheduled',
    route: [
      { stationCode: 'MMCT', stationName: 'Mumbai Central', distanceFromOriginKm: 0 },
      { stationCode: 'BVI', stationName: 'Borivali', distanceFromOriginKm: 30 },
      { stationCode: 'VAPI', stationName: 'Vapi', distanceFromOriginKm: 170 },
      { stationCode: 'ST', stationName: 'Surat', distanceFromOriginKm: 263 },
      { stationCode: 'BH', stationName: 'Bharuch Jn', distanceFromOriginKm: 322 },
      { stationCode: 'BRC', stationName: 'Vadodara Jn', distanceFromOriginKm: 392 },
      { stationCode: 'ANND', stationName: 'Anand Jn', distanceFromOriginKm: 427 },
      { stationCode: 'ND', stationName: 'Nadiad Jn', distanceFromOriginKm: 446 },
      { stationCode: 'ADI', stationName: 'Ahmedabad Jn', distanceFromOriginKm: 491 },
    ],
  },
  {
    trainNumber: '12723',
    trainName: 'Telangana Express',
    maxParcelWeightKg: 4000,
    availableWeightKg: 4000,
    status: 'Scheduled',
    route: [
      { stationCode: 'HYB', stationName: 'Hyderabad Deccan', distanceFromOriginKm: 0 },
      { stationCode: 'SC', stationName: 'Secunderabad Jn', distanceFromOriginKm: 10 },
      { stationCode: 'KZJ', stationName: 'Kazipet Jn', distanceFromOriginKm: 142 },
      { stationCode: 'RDM', stationName: 'Ramagundam', distanceFromOriginKm: 234 },
      { stationCode: 'BPQ', stationName: 'Balharshah', distanceFromOriginKm: 376 },
      { stationCode: 'NGP', stationName: 'Nagpur', distanceFromOriginKm: 587 },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', distanceFromOriginKm: 983 },
      { stationCode: 'VGLJ', stationName: 'Veerangana Laxmibai Jhansi', distanceFromOriginKm: 1274 },
      { stationCode: 'GWL', stationName: 'Gwalior Jn', distanceFromOriginKm: 1371 },
      { stationCode: 'AGC', stationName: 'Agra Cantt', distanceFromOriginKm: 1489 },
      { stationCode: 'MTJ', stationName: 'Mathura Jn', distanceFromOriginKm: 1543 },
      { stationCode: 'NZM', stationName: 'Hazrat Nizamuddin', distanceFromOriginKm: 1676 },
      { stationCode: 'NDLS', stationName: 'New Delhi', distanceFromOriginKm: 1683 },
    ],
  },
  {
    trainNumber: '12137',
    trainName: 'Punjab Mail',
    maxParcelWeightKg: 4500,
    availableWeightKg: 4500,
    status: 'Scheduled',
    route: [
      { stationCode: 'CSMT', stationName: 'Chhatrapati Shivaji Maharaj Terminus', distanceFromOriginKm: 0 },
      { stationCode: 'KYN', stationName: 'Kalyan Jn', distanceFromOriginKm: 54 },
      { stationCode: 'NK', stationName: 'Nashik Road', distanceFromOriginKm: 188 },
      { stationCode: 'MMR', stationName: 'Manmad Jn', distanceFromOriginKm: 261 },
      { stationCode: 'BSL', stationName: 'Bhusaval Jn', distanceFromOriginKm: 445 },
      { stationCode: 'KNW', stationName: 'Khandwa', distanceFromOriginKm: 568 },
      { stationCode: 'ET', stationName: 'Itarsi Jn', distanceFromOriginKm: 752 },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', distanceFromOriginKm: 850 },
      { stationCode: 'VGLJ', stationName: 'Veerangana Laxmibai Jhansi', distanceFromOriginKm: 1141 },
      { stationCode: 'GWL', stationName: 'Gwalior Jn', distanceFromOriginKm: 1238 },
      { stationCode: 'AGC', stationName: 'Agra Cantt', distanceFromOriginKm: 1356 },
      { stationCode: 'MTJ', stationName: 'Mathura Jn', distanceFromOriginKm: 1410 },
      { stationCode: 'NDLS', stationName: 'New Delhi', distanceFromOriginKm: 1551 },
      { stationCode: 'ROK', stationName: 'Rohtak Jn', distanceFromOriginKm: 1622 },
      { stationCode: 'BTI', stationName: 'Bathinda Jn', distanceFromOriginKm: 1849 },
      { stationCode: 'FZR', stationName: 'Firozpur Cantt', distanceFromOriginKm: 1936 },
    ],
  },
  {
    trainNumber: '12801',
    trainName: 'Purushottam Express',
    maxParcelWeightKg: 4000,
    availableWeightKg: 4000,
    status: 'Scheduled',
    route: [
      { stationCode: 'PURI', stationName: 'Puri', distanceFromOriginKm: 0 },
      { stationCode: 'KUR', stationName: 'Khurda Road Jn', distanceFromOriginKm: 44 },
      { stationCode: 'BBS', stationName: 'Bhubaneswar', distanceFromOriginKm: 63 },
      { stationCode: 'CTC', stationName: 'Cuttack', distanceFromOriginKm: 91 },
      { stationCode: 'BLS', stationName: 'Balasore', distanceFromOriginKm: 268 },
      { stationCode: 'TATA', stationName: 'Tatanagar Jn', distanceFromOriginKm: 515 },
      { stationCode: 'BKSC', stationName: 'Bokaro Steel City', distanceFromOriginKm: 666 },
      { stationCode: 'GAYA', stationName: 'Gaya Jn', distanceFromOriginKm: 868 },
      { stationCode: 'DDU', stationName: 'Pt Deen Dayal Upadhyaya Jn', distanceFromOriginKm: 1071 },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Jn', distanceFromOriginKm: 1223 },
      { stationCode: 'GZB', stationName: 'Ghaziabad', distanceFromOriginKm: 1833 },
      { stationCode: 'ANVT', stationName: 'Anand Vihar Terminal', distanceFromOriginKm: 1846 },
    ],
  },
  {
    trainNumber: '12555',
    trainName: 'Gorakhdham Express',
    maxParcelWeightKg: 4000,
    availableWeightKg: 4000,
    status: 'Scheduled',
    route: [
      { stationCode: 'GKP', stationName: 'Gorakhpur Jn', distanceFromOriginKm: 0 },
      { stationCode: 'BST', stationName: 'Basti', distanceFromOriginKm: 65 },
      { stationCode: 'GD', stationName: 'Gonda Jn', distanceFromOriginKm: 154 },
      { stationCode: 'LKO', stationName: 'Lucknow NR', distanceFromOriginKm: 271 },
      { stationCode: 'CNB', stationName: 'Kanpur Central', distanceFromOriginKm: 345 },
      { stationCode: 'NDLS', stationName: 'New Delhi', distanceFromOriginKm: 785 },
      { stationCode: 'ROK', stationName: 'Rohtak Jn', distanceFromOriginKm: 856 },
      { stationCode: 'BNW', stationName: 'Bhiwani', distanceFromOriginKm: 906 },
      { stationCode: 'HSR', stationName: 'Hisar', distanceFromOriginKm: 966 },
      { stationCode: 'SSA', stationName: 'Sirsa', distanceFromOriginKm: 1047 },
      { stationCode: 'BTI', stationName: 'Bathinda Jn', distanceFromOriginKm: 1123 },
    ],
  },
  {
    trainNumber: '12627',
    trainName: 'Karnataka Express',
    maxParcelWeightKg: 4500,
    availableWeightKg: 4500,
    status: 'Scheduled',
    route: [
      { stationCode: 'SBC', stationName: 'KSR Bengaluru', distanceFromOriginKm: 0 },
      { stationCode: 'ATP', stationName: 'Anantapur', distanceFromOriginKm: 235 },
      { stationCode: 'GTL', stationName: 'Guntakal Jn', distanceFromOriginKm: 302 },
      { stationCode: 'RC', stationName: 'Raichur', distanceFromOriginKm: 423 },
      { stationCode: 'WADI', stationName: 'Wadi Jn', distanceFromOriginKm: 531 },
      { stationCode: 'KLBG', stationName: 'Kalaburagi', distanceFromOriginKm: 567 },
      { stationCode: 'SUR', stationName: 'Solapur Jn', distanceFromOriginKm: 680 },
      { stationCode: 'DD', stationName: 'Daund Jn', distanceFromOriginKm: 868 },
      { stationCode: 'MMR', stationName: 'Manmad Jn', distanceFromOriginKm: 1105 },
      { stationCode: 'BSL', stationName: 'Bhusaval Jn', distanceFromOriginKm: 1289 },
      { stationCode: 'ET', stationName: 'Itarsi Jn', distanceFromOriginKm: 1596 },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', distanceFromOriginKm: 1694 },
      { stationCode: 'VGLJ', stationName: 'Veerangana Laxmibai Jhansi', distanceFromOriginKm: 1985 },
      { stationCode: 'GWL', stationName: 'Gwalior Jn', distanceFromOriginKm: 2082 },
      { stationCode: 'AGC', stationName: 'Agra Cantt', distanceFromOriginKm: 2200 },
      { stationCode: 'NDLS', stationName: 'New Delhi', distanceFromOriginKm: 2395 },
    ],
  },
];

const seedTrains = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/rail_parcel_db';
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected for seeding...');

    for (const train of trains) {
      await Train.updateOne(
        { trainNumber: train.trainNumber },
        { $set: train },
        { upsert: true }
      );
      console.log(`Seeded: #${train.trainNumber} — ${train.trainName} (${train.route.length} stops)`);
    }

    console.log(`\nDone! ${trains.length} trains are ready in MongoDB.`);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedTrains();
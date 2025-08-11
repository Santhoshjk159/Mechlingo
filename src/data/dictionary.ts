// Import all engineering term images
import PA from "@/assets/terms/PA.jpg";
import PB from "@/assets/terms/PB.jpg";
import PC from "@/assets/terms/PC.jpg";
import PD from "@/assets/terms/PD.jpg";
import PE from "@/assets/terms/PE.jpg";
import PF from "@/assets/terms/PF.jpg";
import PG from "@/assets/terms/PG.jpg";
import PH from "@/assets/terms/PH.jpg";
import PI from "@/assets/terms/PI.jpg";
import PJ from "@/assets/terms/PJ.jpg";
import PK from "@/assets/terms/PK.jpg";
import PL from "@/assets/terms/PL.jpg";
import PM from "@/assets/terms/PM.jpg";
import PN from "@/assets/terms/PN.jpg";
import PO from "@/assets/terms/PO.jpg";
import PP from "@/assets/terms/PP.jpg";
import PQ from "@/assets/terms/PQ.jpg";
import PR from "@/assets/terms/PR.jpg";
import PS from "@/assets/terms/PS.jpg";
import PT from "@/assets/terms/PT.jpg";
import PU from "@/assets/terms/PU.jpg";
import PV from "@/assets/terms/PV.jpg";
import PW from "@/assets/terms/PW.jpg";
import PX from "@/assets/terms/PX.jpg";
import PY from "@/assets/terms/PY.jpg";
import PZ from "@/assets/terms/PZ.jpg";
import HA from "@/assets/terms/HA.jpg";
import HB from "@/assets/terms/HB.jpg";
import HC from "@/assets/terms/HC.jpg";
import HD from "@/assets/terms/HD.jpg";
import HE from "@/assets/terms/HE.jpg";
import HF from "@/assets/terms/HF.jpg";
import HG from "@/assets/terms/HG.jpg";
import HH from "@/assets/terms/HH.jpg";
import HI from "@/assets/terms/HI.jpg";
import HJ from "@/assets/terms/HJ.jpg";
import HK from "@/assets/terms/HK.jpg";
import HL from "@/assets/terms/HL.jpg";
import HM from "@/assets/terms/HM.jpg";
import HN from "@/assets/terms/HN.jpg";
import HO from "@/assets/terms/HO.jpg";
import HP from "@/assets/terms/HP.jpg";
import HQ from "@/assets/terms/HQ.jpg";
import HR from "@/assets/terms/HR.jpg";
import HS from "@/assets/terms/HS.jpg";
import HT from "@/assets/terms/HT.jpg";
import HU from "@/assets/terms/HU.jpg";
import HV from "@/assets/terms/HV.jpg";
import HW from "@/assets/terms/HW.jpg";
import HX from "@/assets/terms/HX.jpg";
import HY from "@/assets/terms/HY.jpg";
import HZ from "@/assets/terms/HZ.jpg";


export interface DictionaryEntry {
  letter: string;
  primeMover: {
    term: string;
    description: string;
    image: string;
  };
  hybridVehicle: {
    term: string;
    description: string;
    image: string;
  };
}

export const dictionaryData: DictionaryEntry[] = [
  {
    letter: 'A',
    primeMover: {
      term: 'Alternator',
      description: 'Device that converts mechanical energy into electricity to power a vehicle\'s systems.',
      image: PA
    },
    hybridVehicle: {
      term: 'Automatic Transmission',
      description: 'Gearbox that changes gears automatically without driver input.',
      image: HA
    }
  },
  {
    letter: 'B',
    primeMover: {
      term: 'Boiler',
      description: 'Closed Vessel that produces steam by heating water, used to drive steam engines.',
      image: PB
    },
    hybridVehicle: {
      term: 'Battery Pack',
      description: 'Group of rechargeable cells storing energy for the electric motor.',
      image: HB
    }
  },
  {
    letter: 'C',
    primeMover: {
      term: 'Crankshaft',
      description: 'Rotating shaft that converts piston motion into rotary motion.',
      image: PC
    },
    hybridVehicle: {
      term: 'CVT (Continuously Variable Transmission)',
      description: 'Transmission with infinite gear ratios for smooth power delivery.',
      image: HC
    }
  },
  {
    letter: 'D',
    primeMover: {
      term: 'Diesel Engine',
      description: 'Internal combustion engine running on diesel fuel using compression ignition.',
      image: PD
    },
    hybridVehicle: {
      term: 'Dual Clutch Transmission',
      description: 'Gearbox using two clutches for fast and efficient gear shifts.',
      image: HD
    }
  },
  {
    letter: 'E',
    primeMover: {
      term: 'Electric Motor',
      description: 'Machine that converts electrical energy into mechanical motion.',
      image: PE
    },
    hybridVehicle: {
      term: 'Electric Traction Motor',
      description: 'The electric motor that provides propulsion in hybrid and electric vehicles.',
      image: HE
    }
  },
  {
    letter: 'F',
    primeMover: {
      term: 'Flywheel',
      description: 'Heavy rotating disk that stores and releases rotational energy.',
      image: PF
    },
    hybridVehicle: {
      term: 'Fuel Cell Stack',
      description: 'Device that generates electricity from hydrogen and oxygen for propulsion.',
      image: HF
    }
  },
  {
    letter: 'G',
    primeMover: {
      term: 'Gas Turbine',
      description: 'Rotary engine that burns fuel to spin a turbine for power generation or propulsion.',
      image: PG
    },
    hybridVehicle: {
      term: 'Gear Reduction Unit',
      description: 'Mechanism that reduces motor speed while increasing torque for wheels.',
      image: HG
    }
  },
  {
    letter: 'H',
    primeMover: {
      term: 'Hydraulic Motor',
      description: 'Motor that converts pressurized fluid energy into mechanical motion.',
      image: PH
    },
    hybridVehicle: {
      term: 'Hybrid Electric Vehicle',
      description: 'Vehicle powered by both an internal combustion engine and an electric motor.',
      image: HH
    }
  },
  {
    letter: 'I',
    primeMover: {
      term: 'Internal Combustion Engine',
      description: 'Engine that burns fuel inside cylinders to produce power.',
      image: PI
    },
    hybridVehicle: {
      term: 'Inverter',
      description: 'Converts battery DC power into AC power for the electric motor.',
      image: HI
    }
  },
  {
    letter: 'J',
    primeMover: {
      term: 'Jet Engine',
      description: 'Reaction engine that produces thrust by expelling high-speed exhaust gases.',
      image: PJ
    },
    hybridVehicle: {
      term: 'Junction Box',
      description: 'High-voltage connection hub for distributing electrical power in an EV.',
      image: HJ
    }
  },
  {
    letter: 'K',
    primeMover: {
      term: 'Kaplan Turbine',
      description: 'Water turbine with adjustable blades for low-head hydroelectric plants.',
      image: PK
    },
    hybridVehicle: {
      term: 'KERS (Kinetic Energy Recovery System)',
      description: 'System that stores braking energy and reuses it for acceleration.',
      image: HK
    }
  },
  {
    letter: 'L',
    primeMover: {
      term: 'Linear Motor',
      description: 'Motor that produces motion in a straight line instead of rotation.',
      image: PL
    },
    hybridVehicle: {
      term: 'Lithium-ion Battery',
      description: 'Lightweight, high-capacity rechargeable battery used in hybrids and EVs.',
      image: HL
    }
  },
  {
    letter: 'M',
    primeMover: {
      term: 'Microturbine',
      description: 'Small gas turbine used for power generation or auxiliary propulsion.',
      image: PM
    },
    hybridVehicle: {
      term: 'Mild Hybrid Drivetrain',
      description: 'Hybrid system where the motor assists but cannot power the vehicle alone.',
      image: HM
    }
  },
  {
    letter: 'N',
    primeMover: {
      term: 'Nuclear Reactor',
      description: 'Device that uses nuclear fission to generate heat for propulsion or electricity.',
      image: PN
    },
    hybridVehicle: {
      term: 'Nickel-Metal Hydride Battery',
      description: 'Rechargeable battery type used in some hybrid vehicles.',
      image: HN
    }
  },
  {
    letter: 'O',
    primeMover: {
      term: 'Oscillating Steam Engine',
      description: 'Steam engine where the cylinder pivots to admit and exhaust steam.',
      image: PO
    },
    hybridVehicle: {
      term: 'Onboard Charger',
      description: 'Device that converts AC from a charging station to DC for the battery.',
      image: HO
    }
  },
  {
    letter: 'P',
    primeMover: {
      term: 'Piston',
      description: 'Moving component in a cylinder that transfers force from expanding gas to the crankshaft.',
      image: PP
    },
    hybridVehicle: {
      term: 'Plug-in Hybrid Electric Vehicle (PHEV)',
      description: 'Hybrid with a larger battery that can be charged from the grid.',
      image: HP
    }
  },
  {
    letter: 'Q',
    primeMover: {
      term: 'Quick-Acting Governor',
      description: 'Device that rapidly regulates engine speed by controlling fuel flow.',
      image: PQ
    },
    hybridVehicle: {
      term: 'Quick Charging Station',
      description: 'High-power charger that recharges batteries much faster than normal.',
      image: HQ
    }
  },
  {
    letter: 'R',
    primeMover: {
      term: 'Rotary Engine',
      description: 'Engine where rotors turn inside a chamber instead of using pistons.',
      image: PR
    },
    hybridVehicle: {
      term: 'Regenerative Braking',
      description: 'System that converts braking energy into electricity stored in the battery.',
      image: HR
    }
  },
  {
    letter: 'S',
    primeMover: {
      term: 'Steam Turbine',
      description: 'Turbine driven by high-pressure steam to produce rotary motion.',
      image: PS
    },
    hybridVehicle: {
      term: 'Series Hybrid Layout',
      description: 'Hybrid setup where only the electric motor drives the wheels.',
      image: HS
    }
  },
  {
    letter: 'T',
    primeMover: {
      term: 'Two-Stroke Engine',
      description: 'Engine completing a power cycle in two piston strokes per revolution.',
      image: PT
    },
    hybridVehicle: {
      term: 'Traction Motor',
      description: 'Main electric motor that powers the vehicle\'s wheels.',
      image: HT
    }
  },
  {
    letter: 'U',
    primeMover: {
      term: 'Universal Motor',
      description: 'Motor that runs on both AC and DC power, common in tools.',
      image: PU
    },
    hybridVehicle: {
      term: 'Ultra-capacitor',
      description: 'Energy storage device that charges and discharges very quickly.',
      image: HU
    }
  },
  {
    letter: 'V',
    primeMover: {
      term: 'Variable Geometry Turbocharger',
      description: 'Turbocharger with adjustable vanes for better efficiency at all speeds.',
      image: PV
    },
    hybridVehicle: {
      term: 'Vehicle Control Unit (VCU)',
      description: 'Computer that manages all hybrid and electric vehicle systems.',
      image: HV
    }
  },
  {
    letter: 'W',
    primeMover: {
      term: 'Wind Turbine',
      description: 'Device that converts wind energy into mechanical or electrical power.',
      image: PW
    },
    hybridVehicle: {
      term: 'Wireless Charging Pad',
      description: 'Device that charges a vehicle battery without physical cables.',
      image: HW
    }
  },
  {
    letter: 'X',
    primeMover: {
      term: 'X-Type Marine Engine',
      description: 'Large marine engine with an X-shaped cylinder arrangement.',
      image: PX
    },
    hybridVehicle: {
      term: 'X-by-Wire Steering',
      description: 'Electronic steering system replacing mechanical linkages.',
      image: HX
    }
  },
  {
    letter: 'Y',
    primeMover: {
      term: 'Yaw Drive',
      description: 'Mechanism that turns a wind turbine to face the wind.',
      image: PY
    },
    hybridVehicle: {
      term: 'Yaw Control System',
      description: 'System that improves stability by adjusting power to individual wheels.',
      image: HY
    }
  },
  {
    letter: 'Z',
    primeMover: {
      term: 'Zero-Load Start Motor',
      description: 'Motor designed to start without any mechanical load.',
      image: PZ
    },
    hybridVehicle: {
      term: 'Zero Emission Vehicle',
      description: 'Vehicle that produces no exhaust emissions during operation.',
      image: HZ
    }
  }
];
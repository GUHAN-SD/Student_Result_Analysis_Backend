const mongoose = require('mongoose')
const dotenv   = require('dotenv')
dotenv.config()

const Student = require('./models/Student')

const DEPTS = ['CSE','IT','ECE','EEE','MECH','AUTO','CIVIL','CHEM','BIOTECH','AERO']
const SEMESTERS = [1,2,3,4,5,6,7,8]
const SEM_YEAR  = { 1:'24',2:'24',3:'23',4:'23',5:'22',6:'22',7:'21',8:'21' }

const NAMES = [
  ['AAKASH','A'],['ARJUN','B'],['ARUN','C'],['BHARATH','D'],['DEEPAK','E'],
  ['DINESH','G'],['GANESH','K'],['HARISH','M'],['KARTHIK','P'],['KUMAR','R'],
  ['LAVANYA','S'],['MEENA','T'],['NITHYA','V'],['POOJA','N'],['PRIYA','L'],
  ['RAHUL','J'],['RAVI','H'],['SNEHA','I'],['SURYA','O'],['VIJAY','U'],
]

const SUBJECTS = {
  CSE:{1:[{code:'MA3151'},{code:'PH3151'},{code:'CY3151'},{code:'CS3151'},{code:'GE3151'},{code:'GE3152'}],2:[{code:'MA3251'},{code:'CS3251'},{code:'CS3271'},{code:'CS3252'},{code:'GE3251'},{code:'CS3253'}],3:[{code:'MA3354'},{code:'CS3301'},{code:'CS3391'},{code:'CS3351'},{code:'CS3381'},{code:'CS3361'}],4:[{code:'CS3491'},{code:'CB3491'},{code:'CCS334'},{code:'CCS335'},{code:'CS3501'},{code:'CS3551'}],5:[{code:'CB3492'},{code:'CCS336'},{code:'CCS337'},{code:'CS3502'},{code:'CS3552'},{code:'CS3591'}],6:[{code:'CS3601'},{code:'CS3602'},{code:'CS3651'},{code:'CS3661'},{code:'CS3671'},{code:'CS3681'}],7:[{code:'CS3701'},{code:'CS3751'},{code:'CS3761'},{code:'CS3781'},{code:'CS3791'}],8:[{code:'CS3811'},{code:'CS3821'},{code:'CS3831'},{code:'CS3841'}]},
  IT:{1:[{code:'MA3151'},{code:'PH3151'},{code:'IT3151'},{code:'IT3152'},{code:'GE3152'}],2:[{code:'MA3251'},{code:'IT3251'},{code:'IT3252'},{code:'IT3253'},{code:'IT3254'}],3:[{code:'IT3301'},{code:'IT3302'},{code:'IT3303'},{code:'IT3304'},{code:'IT3305'}],4:[{code:'IT3401'},{code:'IT3402'},{code:'IT3403'},{code:'IT3404'},{code:'IT3406'}],5:[{code:'IT3501'},{code:'IT3502'},{code:'IT3503'},{code:'IT3504'},{code:'IT3506'}],6:[{code:'IT3601'},{code:'IT3602'},{code:'IT3603'},{code:'IT3604'},{code:'IT3606'}],7:[{code:'IT3701'},{code:'IT3702'},{code:'IT3703'},{code:'IT3705'},{code:'IT3706'}],8:[{code:'IT3801'},{code:'IT3802'},{code:'IT3803'},{code:'IT3804'}]},
  ECE:{1:[{code:'MA3151'},{code:'PH3151'},{code:'EC3151'},{code:'GE3151'},{code:'GE3152'}],2:[{code:'MA3251'},{code:'EC3251'},{code:'EC3252'},{code:'EC3253'},{code:'EC3255'}],3:[{code:'EC3301'},{code:'EC3302'},{code:'EC3303'},{code:'EC3304'},{code:'EC3306'}],4:[{code:'EC3401'},{code:'EC3402'},{code:'EC3403'},{code:'EC3404'},{code:'EC3406'}],5:[{code:'EC3501'},{code:'EC3502'},{code:'EC3503'},{code:'EC3504'},{code:'EC3506'}],6:[{code:'EC3601'},{code:'EC3602'},{code:'EC3603'},{code:'EC3604'},{code:'EC3606'}],7:[{code:'EC3701'},{code:'EC3702'},{code:'EC3703'},{code:'EC3705'},{code:'EC3706'}],8:[{code:'EC3801'},{code:'EC3802'},{code:'EC3803'},{code:'EC3804'}]},
  EEE:{1:[{code:'MA3151'},{code:'PH3151'},{code:'EE3151'},{code:'GE3151'},{code:'GE3152'}],2:[{code:'MA3251'},{code:'EE3251'},{code:'EE3252'},{code:'EE3253'},{code:'EE3255'}],3:[{code:'EE3301'},{code:'EE3302'},{code:'EE3303'},{code:'EE3304'},{code:'EE3306'}],4:[{code:'EE3401'},{code:'EE3402'},{code:'EE3403'},{code:'EE3404'},{code:'EE3406'}],5:[{code:'EE3501'},{code:'EE3502'},{code:'EE3503'},{code:'EE3504'},{code:'EE3506'}],6:[{code:'EE3601'},{code:'EE3602'},{code:'EE3603'},{code:'EE3604'},{code:'EE3606'}],7:[{code:'EE3701'},{code:'EE3702'},{code:'EE3703'},{code:'EE3705'},{code:'EE3706'}],8:[{code:'EE3801'},{code:'EE3802'},{code:'EE3803'},{code:'EE3804'}]},
  MECH:{1:[{code:'MA3151'},{code:'PH3151'},{code:'ME3151'},{code:'ME3152'},{code:'GE3151'}],2:[{code:'MA3251'},{code:'ME3251'},{code:'ME3252'},{code:'ME3253'},{code:'ME3255'}],3:[{code:'ME3301'},{code:'ME3302'},{code:'ME3303'},{code:'ME3304'},{code:'ME3306'}],4:[{code:'ME3401'},{code:'ME3402'},{code:'ME3403'},{code:'ME3404'},{code:'ME3406'}],5:[{code:'ME3501'},{code:'ME3502'},{code:'ME3503'},{code:'ME3504'},{code:'ME3506'}],6:[{code:'ME3601'},{code:'ME3602'},{code:'ME3603'},{code:'ME3604'},{code:'ME3606'}],7:[{code:'ME3701'},{code:'ME3702'},{code:'ME3703'},{code:'ME3705'},{code:'ME3706'}],8:[{code:'ME3801'},{code:'ME3802'},{code:'ME3803'},{code:'ME3804'}]},
  AUTO:{1:[{code:'MA3151'},{code:'PH3151'},{code:'AU3151'},{code:'AU3152'},{code:'GE3151'}],2:[{code:'MA3251'},{code:'AU3251'},{code:'AU3252'},{code:'AU3253'},{code:'AU3255'}],3:[{code:'AU3301'},{code:'AU3302'},{code:'AU3303'},{code:'AU3304'},{code:'AU3306'}],4:[{code:'AU3401'},{code:'AU3402'},{code:'AU3403'},{code:'AU3404'},{code:'AU3406'}],5:[{code:'AU3501'},{code:'AU3502'},{code:'AU3503'},{code:'AU3504'},{code:'AU3506'}],6:[{code:'AU3601'},{code:'AU3602'},{code:'AU3603'},{code:'AU3604'},{code:'AU3606'}],7:[{code:'AU3701'},{code:'AU3702'},{code:'AU3704'},{code:'AU3705'},{code:'AU3706'}],8:[{code:'AU3801'},{code:'AU3802'},{code:'AU3803'},{code:'AU3804'}]},
  CIVIL:{1:[{code:'MA3151'},{code:'PH3151'},{code:'CE3151'},{code:'CE3152'},{code:'GE3151'}],2:[{code:'MA3251'},{code:'CE3251'},{code:'CE3252'},{code:'CE3253'},{code:'CE3254'}],3:[{code:'CE3301'},{code:'CE3302'},{code:'CE3303'},{code:'CE3304'},{code:'CE3305'}],4:[{code:'CE3401'},{code:'CE3402'},{code:'CE3403'},{code:'CE3404'},{code:'CE3406'}],5:[{code:'CE3501'},{code:'CE3502'},{code:'CE3503'},{code:'CE3504'},{code:'CE3506'}],6:[{code:'CE3601'},{code:'CE3602'},{code:'CE3603'},{code:'CE3604'},{code:'CE3605'}],7:[{code:'CE3701'},{code:'CE3702'},{code:'CE3703'},{code:'CE3705'},{code:'CE3706'}],8:[{code:'CE3801'},{code:'CE3802'},{code:'CE3803'},{code:'CE3804'}]},
  CHEM:{1:[{code:'MA3151'},{code:'PH3151'},{code:'CH3151'},{code:'CH3152'},{code:'GE3151'}],2:[{code:'MA3251'},{code:'CH3251'},{code:'CH3252'},{code:'CH3253'},{code:'CH3255'}],3:[{code:'CH3301'},{code:'CH3302'},{code:'CH3303'},{code:'CH3304'},{code:'CH3306'}],4:[{code:'CH3401'},{code:'CH3402'},{code:'CH3403'},{code:'CH3405'},{code:'CH3406'}],5:[{code:'CH3501'},{code:'CH3502'},{code:'CH3503'},{code:'CH3505'},{code:'CH3506'}],6:[{code:'CH3601'},{code:'CH3602'},{code:'CH3603'},{code:'CH3604'},{code:'CH3606'}],7:[{code:'CH3701'},{code:'CH3702'},{code:'CH3703'},{code:'CH3705'},{code:'CH3706'}],8:[{code:'CH3801'},{code:'CH3802'},{code:'CH3803'},{code:'CH3804'}]},
  BIOTECH:{1:[{code:'MA3151'},{code:'PH3151'},{code:'BT3151'},{code:'BT3152'},{code:'GE3151'}],2:[{code:'MA3251'},{code:'BT3251'},{code:'BT3252'},{code:'BT3253'},{code:'BT3255'}],3:[{code:'BT3301'},{code:'BT3302'},{code:'BT3303'},{code:'BT3304'},{code:'BT3306'}],4:[{code:'BT3401'},{code:'BT3402'},{code:'BT3403'},{code:'BT3404'},{code:'BT3406'}],5:[{code:'BT3501'},{code:'BT3502'},{code:'BT3503'},{code:'BT3505'},{code:'BT3506'}],6:[{code:'BT3601'},{code:'BT3602'},{code:'BT3603'},{code:'BT3604'},{code:'BT3606'}],7:[{code:'BT3701'},{code:'BT3702'},{code:'BT3703'},{code:'BT3705'},{code:'BT3706'}],8:[{code:'BT3801'},{code:'BT3802'},{code:'BT3803'},{code:'BT3804'}]},
  AERO:{1:[{code:'MA3151'},{code:'PH3151'},{code:'AE3151'},{code:'AE3152'},{code:'GE3151'}],2:[{code:'MA3251'},{code:'AE3251'},{code:'AE3252'},{code:'AE3253'},{code:'AE3255'}],3:[{code:'AE3301'},{code:'AE3302'},{code:'AE3303'},{code:'AE3304'},{code:'AE3306'}],4:[{code:'AE3401'},{code:'AE3402'},{code:'AE3403'},{code:'AE3404'},{code:'AE3406'}],5:[{code:'AE3501'},{code:'AE3502'},{code:'AE3503'},{code:'AE3504'},{code:'AE3506'}],6:[{code:'AE3601'},{code:'AE3602'},{code:'AE3603'},{code:'AE3604'},{code:'AE3606'}],7:[{code:'AE3701'},{code:'AE3702'},{code:'AE3703'},{code:'AE3705'},{code:'AE3706'}],8:[{code:'AE3801'},{code:'AE3802'},{code:'AE3803'},{code:'AE3804'}]},
}

function pad(n) { return String(n).padStart(2,'0') }

function genMarks(dept, sem) {
  const m = {}
  ;(SUBJECTS[dept]?.[sem] ?? []).forEach(s => {
    const total = Math.random() < 0.15
      ? Math.floor(Math.random() * 39) + 1
      : Math.floor(Math.random() * 61) + 40
    const int = Math.min(40, Math.floor(total * 0.4))
    const ext = total - int
    m[`${dept}_${sem}_${s.code}`] = { int: String(int), ext: String(ext) }
  })
  return m
}

async function seed() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('✅ MongoDB connected')

  await Student.deleteMany({})
  console.log('🗑 Old data cleared')

  const students = []

  DEPTS.forEach(dept => {
    for (let roll = 1; roll <= 20; roll++) {
      const i   = roll - 1
      const sem = SEMESTERS[i % 8]
      students.push({
        regNo    : `${SEM_YEAR[sem]}${dept}${pad(roll)}`,
        dob      : `${pad((i%28)+1)}-${pad((i%12)+1)}-${2002+(i%3)}`,
        name     : `${NAMES[i][0]} ${NAMES[i][1]}`,
        dept,
        semester : sem,
        marks    : genMarks(dept, sem),
        createdAt: new Date().toISOString(),
      })
    }
  })

  students.push({
    regNo    : '22CSE15',
    dob      : '16-12-2004',
    name     : 'GUHAN A',
    dept     : 'CSE',
    semester : 5,
    marks    : {
      'CSE_5_CB3492': { int: '32', ext: '46' },
      'CSE_5_CCS336': { int: '35', ext: '50' },
      'CSE_5_CCS337': { int: '26', ext: '36' },
      'CSE_5_CS3502': { int: '38', ext: '53' },
      'CSE_5_CS3552': { int: '30', ext: '44' },
      'CSE_5_CS3591': { int: '22', ext: '33' },
    },
    createdAt: new Date().toISOString(),
  })

  await Student.insertMany(students)
  console.log(`✅ ${students.length} students inserted to MongoDB`)

  await mongoose.disconnect()
  console.log('👋 Done!')
}

seed().catch(err => { console.error(err); process.exit(1) })
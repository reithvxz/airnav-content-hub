import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  const users = [
    { name: 'ROSEDI', nik: '10083363', jabatan: 'General Manager', jabatan_tim: 'Penanggung Jawab', role: Role.viewer, password: 'viewer123' },
    { name: 'DOLBY RUDOLF GUMILAR', nik: '10010113', jabatan: 'Manager Administrasi dan Keuangan', jabatan_tim: 'Pengarah', role: Role.viewer, password: 'viewer123' },
    { name: 'FAISAL D. SINAGA', nik: '10012290', jabatan: 'Spesialis ATS System', jabatan_tim: 'Ketua Tim', role: Role.ketua, password: 'ketua123' },
    { name: 'KUSINDRA ARSA HUDA', nik: '10011859', jabatan: 'Staf Administrasi', jabatan_tim: 'Wakil Ketua', role: Role.ketua, password: 'ketua123' },
    { name: 'REGINA IVANNY', nik: '10011792', jabatan: 'Staf Administrasi', jabatan_tim: 'Sekretaris 1', role: Role.sekretaris, password: 'sekre123' },
    { name: 'SEPRINA DEBORA L', nik: '10010605', jabatan: 'Staf Administrasi', jabatan_tim: 'Sekretaris 2', role: Role.sekretaris, password: 'sekre123' },
    { name: 'MAYA KARTIKA SARI', nik: '10011065', jabatan: 'Air Traffic Controller', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'BINTI FITRIANI', nik: '10011135', jabatan: 'Air Traffic Controller', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'ARINDA NIA KUSUMAWATI', nik: '10012088', jabatan: 'Air Traffic Controller', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'FRENTNIDIA HERAWATI', nik: '10010824', jabatan: 'Air Traffic Controller', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'RESANGGA HELMY P', nik: '10099037', jabatan: 'Staf Administrasi', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'SILVY RETNO ANDRIANI', nik: '10011400', jabatan: 'Teknisi Telekomunikasi', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'ELVITA AGUSTINA', nik: '10011669', jabatan: 'Teknisi Telekomunikasi', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'YOGA ARIFAL', nik: '10012400', jabatan: 'Teknisi Penunjang', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'FAJAR NUGROHO', nik: '10013494', jabatan: 'Teknisi Penunjang', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'YHAM KEN YONDHA', nik: '10012791', jabatan: 'Aeronautical Communication Officer', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
    { name: 'AMINATUS SHOLIHAH', nik: '10011610', jabatan: 'AIS Officer', jabatan_tim: 'Anggota', role: Role.employee, password: 'employee123' },
  ];

  for (const user of users) {
    const password_hash = await bcrypt.hash(user.password, 10);
    await prisma.user.upsert({
      where: { nik: user.nik },
      update: {},
      create: {
        nik: user.nik,
        name: user.name,
        jabatan: user.jabatan,
        jabatan_tim: user.jabatan_tim,
        role: user.role,
        password_hash,
      },
    });
    console.log(`Upserted user ${user.name} (${user.role})`);
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

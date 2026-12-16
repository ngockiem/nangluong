'use client';

import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Send } from 'lucide-react';
import { CustomSelect } from './CustomSelect';
import { EnergyButton } from './EnergyButton';

const PROJECT_TYPE_OPTIONS = [
  { value: 'residential', label: 'Hộ gia đình (Nhà phố / Biệt thự)' },
  { value: 'commercial', label: 'Văn phòng / Cửa hàng / Khách sạn' },
  { value: 'factory', label: 'Nhà xưởng SME / Kho lạnh BESS' },
];

const BILL_RANGE_OPTIONS = [
  { value: '2-5', label: 'Từ 2 – 5 triệu VND' },
  { value: '5-15', label: 'Từ 5 – 15 triệu VND' },
  { value: '15-50', label: 'Từ 15 – 50 triệu VND' },
  { value: '50+', label: 'Trên 50 triệu VND' },
];

export function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [projectType, setProjectType] = useState('residential');
  const [billRange, setBillRange] = useState('2-5');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName('');
    setPhone('');
    setEmail('');
    setLocation('');
    setNotes('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-deep-navy">Họ và tên *</span>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Nguyễn Văn A"
            className="w-full px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-deep-navy font-body text-body-md focus:border-energy-blue focus:ring-1 focus:ring-energy-blue outline-none"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-deep-navy">
            Số điện thoại / Zalo *
          </span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="090x xxx xxx"
            className="w-full px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-deep-navy font-body text-body-md focus:border-energy-blue focus:ring-1 focus:ring-energy-blue outline-none"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-deep-navy">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@congty.vn"
            className="w-full px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-deep-navy font-body text-body-md focus:border-energy-blue focus:ring-1 focus:ring-energy-blue outline-none"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-deep-navy">
            Tỉnh / Thành phố *
          </span>
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="TP. Hồ Chí Minh, Bình Dương..."
            className="w-full px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-deep-navy font-body text-body-md focus:border-energy-blue focus:ring-1 focus:ring-energy-blue outline-none"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <CustomSelect
          id="contact-project-type"
          label="Loại công trình"
          value={projectType}
          options={PROJECT_TYPE_OPTIONS}
          onChange={setProjectType}
          triggerBgClass="bg-surface"
        />
        <CustomSelect
          id="contact-bill-range"
          label="Tiền điện trung bình / tháng"
          value={billRange}
          options={BILL_RANGE_OPTIONS}
          onChange={setBillRange}
          triggerBgClass="bg-surface"
        />
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-deep-navy">
          Ghi chú thêm về mái nhà hoặc nhu cầu
        </span>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ví dụ: Mái ngói hướng Nam, muốn lắp thêm pin lưu trữ dự phòng buổi tối..."
          className="w-full px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-deep-navy font-body text-body-md focus:border-energy-blue focus:ring-1 focus:ring-energy-blue outline-none"
        />
      </label>

      <div className="pt-gutter-xs flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-gutter-md">
        <EnergyButton type="submit" variant="primary" className="px-gutter-xl py-3">
          <span>Gửi yêu cầu tư vấn</span>
          <Send className="w-4 h-4" aria-hidden="true" />
        </EnergyButton>
        <span className="font-body text-body-sm text-outline">
          Cam kết bảo mật thông tin khách hàng.
        </span>
      </div>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            role="status"
            className="p-gutter-md rounded border border-energy-blue bg-primary-container text-on-primary-container font-body text-body-md flex items-start gap-2.5"
          >
            <CheckCircle2
              className="w-5 h-5 text-energy-blue shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>
              Đã tiếp nhận yêu cầu! Kỹ sư Nhật Quang sẽ liên hệ lại với bạn trong vòng 24 giờ làm việc.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

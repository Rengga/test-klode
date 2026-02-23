import { useLoaderData, useSearchParams, Form, Link, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import type { RegionData } from "../type";
import GlobeAmericas from "@boxicons/react/GlobeAmericas";
import ChevronDown from "@boxicons/react/ChevronDown";
import Landmark from "@boxicons/react/Landmark";
import City from "@boxicons/react/City";
import Location from "@boxicons/react/Location";
import Filter from "@boxicons/react/Filter";
import ChevronRight from "@boxicons/react/ChevronRight";
import ArrowDownStroke from "@boxicons/react/ArrowDownStroke";

function Dropdown({
  options,
  value,
  onChange,
  placeholder,
  disabled,
  name,
  openDropdown,
  setOpenDropdown,
  iconName,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
  name: string;
  openDropdown: string | null;
  setOpenDropdown: (name: string | null) => void;
  iconName?: "landmark" | "city" | "location";
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const selected = options.find((opt) => opt.value === value);
  const open = openDropdown === name;

  return (
    <div className="relative ">
      <button
        ref={btnRef}
        type="button"
        className="inline-flex items-center w-full gap-2 text-slate-700 bg-white border border-slate-300 hover:bg-blue-200 focus:ring-4 focus:ring-blue-100 shadow font-medium leading-5 rounded-xl text-sm px-4 py-2 focus:outline-none disabled:bg-slate-200 disabled:text-slate-400"
        onClick={() => !disabled && setOpenDropdown(open ? null : name)}
        disabled={disabled}
        tabIndex={0}
        name={name}
      >
        {iconName === "landmark" && <Landmark fill="#5f5f5f" />}
        {iconName === "city" && <City fill="#5f5f5f" />}
        {iconName === "location" && <Location fill="#5f5f5f" />}
        <div className="flex-1 flex justify-between items-center">
          {selected ? selected.label : <span className="text-slate-400">{placeholder}</span>}
          <ChevronDown fill="#9a9a9a" />
        </div>
      </button>
      {open && (
        <div className="absolute z-10 bg-white border border-slate-300 rounded-xl shadow w-full mt-1">
          <ul className="p-2 text-sm text-slate-700 font-medium max-h-60 overflow-auto">
            {options.map((opt) => (
              <li key={opt.value}>
                <button
                  type="button"
                  className={`inline-flex items-center w-full p-2 hover:bg-blue-50 hover:text-blue-700 rounded ${
                    opt.value === value ? "bg-blue-100 text-blue-700" : ""
                  }`}
                  onClick={() => {
                    onChange(opt.value);
                    setOpenDropdown(null);
                  }}
                >
                  {opt.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const data = useLoaderData() as RegionData;
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const provinceId = searchParams.get("province") || "";
  const regencyId = searchParams.get("regency") || "";
  const districtId = searchParams.get("district") || "";

  const selectedProvince = data.provinces.find((p) => String(p.id) === provinceId);
  const regencies = provinceId ? data.regencies.filter((r) => String(r.province_id) === provinceId) : [];
  const selectedRegency = data.regencies.find((r) => String(r.id) === regencyId);
  const districts = regencyId ? data.districts.filter((d) => String(d.regency_id) === regencyId) : [];
  const selectedDistrict = data.districts.find((d) => String(d.id) === districtId);

  function handleReset(e: React.MouseEvent) {
    e.preventDefault();
    navigate("/");
  }

  function handleProvinceChange(value: string) {
    if (value) {
      setSearchParams({ province: value });
    } else {
      setSearchParams({});
    }
  }
  function handleRegencyChange(value: string) {
    setSearchParams({ province: provinceId, regency: value });
  }
  function handleDistrictChange(value: string) {
    setSearchParams({ province: provinceId, regency: regencyId, district: value });
  }

  return (
    <div className="h-screen flex bg-slate-100">
      <aside className="w-sm p-6 shadow-md h-full border-r border-slate-300">
        <div className="flex items-center gap-2 mb-20">
          <div className="p-2 bg-blue-100 rounded-xl w-fit">
            <GlobeAmericas fill="#0aa3ff" />
          </div>
          <span className="font-bold text-xl ">Frontend Assessment</span>
        </div>
        <span className=" text-gray-400 text-sm tracking-widest">FILTER WILAYAH</span>
        <Form method="get" className="space-y-4 mt-8">
          <div>
            <label className="block text-md font-medium mb-2 text-slate-500">Provinsi</label>
            <Dropdown
              name="province"
              options={data.provinces.map((p) => ({ value: String(p.id), label: p.name }))}
              value={provinceId}
              onChange={handleProvinceChange}
              placeholder="Pilih Provinsi"
              disabled={false}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              iconName="landmark"
            />
          </div>

          <div>
            <label className="block text-md font-medium mb-2 text-slate-500">Kota/Kabupaten</label>
            <Dropdown
              name="regency"
              options={regencies.map((r) => ({ value: String(r.id), label: r.name }))}
              value={regencyId}
              onChange={handleRegencyChange}
              placeholder="Pilih Kota/Kabupaten"
              disabled={!provinceId}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              iconName="city"
            />
          </div>

          <div>
            <label className="block text-md font-medium mb-2 text-slate-500">Kecamatan</label>
            <Dropdown
              name="district"
              options={districts.map((d) => ({ value: String(d.id), label: d.name }))}
              value={districtId}
              onChange={handleDistrictChange}
              placeholder="Pilih Kecamatan"
              disabled={!regencyId}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              iconName="location"
            />
          </div>

          <button
            type="button"
            className="inline-flex items-center  justify-center w-full gap-2 text-slate-700 bg-white border border-slate-300 hover:bg-slate-200 hover:border-blue-400 focus:ring-blue-200 hover:border-2 shadow font-medium leading-5 rounded-xl text-sm px-4 py-4 focus:outline-none disabled:bg-slate-100 disabled:text-slate-400 mt-6 cursor-pointer"
            onClick={handleReset}
          >
            <Filter fill="#5f5f5f" />
            RESET
          </button>
        </Form>
      </aside>

      <div className=" w-full">
        <div className="breadcrumb text-sm text-gray-500 mb-6 bg-white py-6 px-10 flex items-center gap-2 border-b border-slate-300">
          <Link to="/">Indonesia</Link>
          {selectedProvince && (
            <div className="flex items-center gap-2">
              {" "}
              <ChevronRight fill="#a0a0a0" size="sm" />
              <span className={selectedProvince && !selectedRegency && !selectedDistrict ? "text-blue-600 font-semibold" : undefined}>
                {selectedProvince.name}
              </span>
            </div>
          )}
          {selectedRegency && (
            <div className="flex items-center gap-2">
              {" "}
              <ChevronRight fill="#a0a0a0" size="sm" />
              <span className={selectedRegency && !selectedDistrict ? "text-blue-600 font-semibold" : undefined}>{selectedRegency.name}</span>
            </div>
          )}
          {selectedDistrict && (
            <div className="flex items-center gap-2">
              {" "}
              <ChevronRight fill="#a0a0a0" size="sm" />
              <span className="text-blue-600 font-semibold">{selectedDistrict.name}</span>
            </div>
          )}
        </div>

        <main className="w-full bg-slate-100 flex justify-center flex-col items-center gap-16 pt-16">
          {selectedProvince && (
            <section>
              <h2 className="text-xs text-center tracking-widest text-blue-500 uppercase">Provinsi</h2>
              <h1 className="text-4xl text-center font-bold">{selectedProvince.name}</h1>
            </section>
          )}

          {selectedRegency && (
            <section>
              <div className="flex w-full justify-center">
                <ArrowDownStroke fill="#a0a0a0" size="md" className="mb-12" />
              </div>
              <h2 className="text-xs text-center tracking-widest text-blue-500 uppercase">Kota / Kabupaten</h2>
              <h1 className="text-4xl text-center font-bold">{selectedRegency.name}</h1>
            </section>
          )}

          {selectedDistrict && (
            <section>
              <div className="flex w-full justify-center">
                <ArrowDownStroke fill="#a0a0a0" size="md" className="mb-12" />
              </div>
              <h2 className="text-xs text-center tracking-widest text-blue-500 uppercase">Kecamatan</h2>
              <h1 className="text-4xl text-center font-bold">{selectedDistrict.name}</h1>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

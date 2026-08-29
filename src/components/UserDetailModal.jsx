import { Modal } from "react-bootstrap";

export default function UserDetailModal({ user, onClose }) {
  if (!user) return null;

  const { name, username, email, phone, website, company, address } = user;
  const fullAddress = `${address.suite}, ${address.street}, ${address.city} ${address.zipcode}`;

  return (
    <Modal show onHide={onClose} centered aria-labelledby="user-detail-title">
      <Modal.Header closeButton>
        <Modal.Title id="user-detail-title">
          <span className="text-lg font-semibold text-slate-900">{name}</span>
          <span className="ml-2 text-sm font-normal text-slate-500">
            @{username}
          </span>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <dl className="grid grid-cols-1 gap-x-4 gap-y-3 text-sm sm:grid-cols-[6rem_1fr]">
          <dt className="font-medium text-slate-500">Email</dt>
          <dd className="break-words text-slate-800">
            <a
              href={`mailto:${email}`}
              className="text-blue-600 hover:underline"
            >
              {email}
            </a>
          </dd>

          <dt className="font-medium text-slate-500">Phone</dt>
          <dd className="break-words text-slate-800">
            <a href={`tel:${phone}`} className="text-blue-600 hover:underline">
              {phone}
            </a>
          </dd>

          <dt className="font-medium text-slate-500">Website</dt>
          <dd className="break-words text-slate-800">
            <a
              href={`https://${website}`}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              {website}
            </a>
          </dd>

          <dt className="font-medium text-slate-500">Company</dt>
          <dd className="break-words text-slate-800">
            {company.name}
            <span className="block text-xs italic text-slate-500">
              &ldquo;{company.catchPhrase}&rdquo;
            </span>
          </dd>

          <dt className="font-medium text-slate-500">Address</dt>
          <dd className="break-words text-slate-800">{fullAddress}</dd>
        </dl>
      </Modal.Body>
    </Modal>
  );
}

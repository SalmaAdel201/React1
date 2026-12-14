import React from "react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

export default function CardForDetails() {
  return (
    <>
      <div className="container">
        <div className="row g-4">
         
          <div className="col-md-3">
            <Link to=" إضاءة" className="card btn btn-outline-warning  d-flex ">
              <Icon
                icon="ic:baseline-settings"
                width="48"
                height="48"
                className="text-warning "
              />
              <div className="card-body ">
                <h4 className="card-title">اضاءة</h4>
                <p className="card-text muted">3 مقالة</p>
              </div>
            </Link>
          </div>{" "}
          <div className="col-md-3">
            <Link to=" بورتريه" className="card btn btn-outline-warning  d-flex ">
              <Icon
                icon="ic:baseline-settings"
                width="48"
                height="48"
                className="text-warning "
              />
              <div className="card-body ">
                <h4 className="card-title">بورتريه</h4>
                <p className="card-text muted">3 مقالة</p>
              </div>
            </Link>
          </div>
          <div className="col-md-3">
            <Link to=" مناظر طبيعية" className="card btn btn-outline-warning  d-flex ">
              <Icon
                icon="ic:baseline-settings"
                width="48"
                height="48"
                className="text-warning "
              />
              <div className="card-body ">
                <h4 className="card-title">مناظر طبيعية</h4>
                <p className="card-text muted">2 مقالة</p>
              </div>
            </Link>
          </div>
          <div className="col-md-3">
            <Link to=" تقنيات" className="card btn btn-outline-warning  d-flex ">
              <Icon
                icon="ic:baseline-settings"
                width="48"
                height="48"
                className="text-warning "
              />
              <div className="card-body ">
                <h4 className="card-title">تقنيات</h4>
                <p className="card-text muted">5 مقالة</p>
              </div>
            </Link>
          </div>
           <div className="col-md-3">
            <Link to=" معدات" className="card btn btn-outline-warning  d-flex ">
              <Icon
                icon="ic:baseline-settings"
                width="48"
                height="48"
                className="text-warning "
              />
              <div className="card-body ">
                <h4 className="card-title">معدات</h4>
                <p className="card-text muted">3 مقالة</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

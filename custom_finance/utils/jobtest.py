import frappe, os

def ping():
    # proves workers can execute a background job
    frappe.logger("rq").info("PING from RQ worker")
    with open("/tmp/rq_ping_ok", "a") as f:
        f.write("ok\n")
    return "pong"
